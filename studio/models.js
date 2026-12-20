import * as T from 'three'
import {makeRider} from 'faceplant-rider'

const vec=(...args)=>new T.Vector3(...args)
const group=parent=>{const g=new T.Group();parent.add(g);return g}
function shape(parent,geom,color,x=0,y=0,z=0,lit=true){
  const mat=lit?new T.MeshStandardMaterial({color,flatShading:true}):new T.MeshBasicMaterial({color})
  const m=new T.Mesh(geom,mat)
  parent.add(m);m.position.set(x,y,z)
  return m
}
const box=(g,c,x,y,z,a,b,d)=>shape(g,new T.BoxGeometry(a,b,d),c,x,y,z)
const disk=(p,c,y,r,h,n=64)=>shape(p,new T.CylinderGeometry(r,r,h,n),c,0,y,0)

function snow(root){
  const rig=makeRider(root)
  // Level the game's sloped reference frame and settle the lowest edge on the plinth.
  rig.group.quaternion.setFromUnitVectors(vec(...rig.normal).normalize(),vec(0,1,0))
  const board=rig.board.children[0].geometry.getAttribute('position')
  const point=vec(),rotation=new T.Quaternion()
  const stand=group(root)
  disk(stand,0x183e5a,-.114,1.04,.12)
  disk(stand,0x52e9ff,-.065,1.045,.013)
  disk(stand,0xd1edff,-.038,1.035,.046)
  for(const [r,c] of [[.93,0x73b9d1],[1.13,0x538fb0],[1.17,0x316582]]){
    shape(stand,new T.RingGeometry(r-.004,r,128),c,0,-.014,0,false).rotation.x=-Math.PI/2
  }
  for(let i=0;i<48;i++){
    const at=group(stand);at.rotation.y=i*Math.PI/24
    box(at,0x5088ae,.98,-.012,0,i%4?.032:.072,.003,.009)
  }
  const shade=shape(stand,new T.CircleGeometry(1,48),0x235576,0,-.01,0,false)
  shade.scale.set(.23,.81,1);shade.rotation.x=-Math.PI/2
  shade.material.transparent=true;shade.material.opacity=.24
  const poses=[[-.64,-.47,.2,-.8,.46],[.08,.1,.91,0,-.11],[.87,.98,.24,.2,-.28]]
  const state={regular:false,x:0,d:0,y:0,air:0,brake:0,landing:0,compression:0,weight:.5,frontLoad:1,rearLoad:1,chatter:0,risk:0}
  const values=[.36,.25,.35,0,.04]
  return {eye:[-3,1.79,-1.61],height:.78,size:2.36,width:2.68,
    update(index,t,k){
      poses[index].forEach((goal,i)=>values[i]+=(goal-values[i])*k)
      const [edge,lean,flex,twist,yaw]=values
      rig.pose({...state,edge,lean,flex,twist,yaw,front:edge+twist*.24,rear:edge-twist*.24},t,0,1)
      rotation.multiplyQuaternions(rig.group.quaternion,rig.board.quaternion)
      let low=Infinity
      for(let i=0;i<board.count;i++)low=Math.min(low,point.fromBufferAttribute(board,i).applyQuaternion(rotation).y)
      rig.group.position.y=-.012-low-point.copy(rig.board.position).applyQuaternion(rig.group.quaternion).y
      shade.rotation.z=-yaw
    }}
}

function village(root){
  // Two banks, a permanent crossing upstream, and a removable short route.
  const water=box(root,0x0b6b82,0,-.37,0,7.24,.5,4.72)
  water.material.roughness=.25
  for(const side of [-1,1]){
    box(root,0x705847,2.35*side,-.237,0,2.52,.56,4.7)
    box(root,0x8aa35b,2.35*side,.05,0,2.55,.15,4.7)
    for(let j=0;j<12;j++){
      const b=shape(root,new T.DodecahedronGeometry(.14+.078*Math.sin(j*8)**2),0x807761,side*1.11,-.02,j*.395-2.17)
      b.rotation.set(j,5*j,j*.7)
    }
    for(const [x,z,s] of [[3.2,-1.87,.97],[2.72,-2,.72],[3.35,-1.21,.63],[1.57,1.96,.62],[2,1.8,.93],[2.54,2.03,.62],[3.16,1.56,1.12],[1.4,-.46,.52]]){
      const g=group(root);g.position.set(side*x,.11,z);g.scale.setScalar(s)
      box(g,0x74523c,0,.23,0,.1,.46,.1)
      for(let i=0;i<3;i++)shape(g,new T.ConeGeometry(.34-i*.052,.62,7),[0x105749,0x187660,0x31916a][i],0,.44+.22*i,0)
    }
  }
  for(let j=0;j<29;j++){
    box(root,0x5cbfca,Math.sin(j*99)*.81,-.112,(j*13%29)*.15-2.12,.024,.012,.09+.13*(j%3))
  }
  for(const x of [2.4,-2.85]){
    const gate=group(root);gate.position.set(x,.12,.04)
    gate.rotation.y=x>0?-.81:.54
    gate.scale.setScalar(x>0?1:.68)
    for(const i of [-1,1]){
      box(gate,0x9b3121,i*.38,.45,0,.18,.88,.57)
      box(gate,0xffbc48,i*.38,.56,.305,.13,.18,.08)
    }
    box(gate,0xc26636,0,.83,0,1,.3,.6)
    for(let i=0;i<2;i++){
      const roof=shape(gate,new T.CylinderGeometry(.35,.91,.34,4),0x1b3443,0,1.12+.36*i,0)
      roof.rotation.y=Math.PI/4;roof.scale.x=1.18-i*.26;roof.scale.z=.88-i*.21
      box(gate,0xd6944d,0,.97+.36*i,0,1.53-.33*i,.05,1.12-.25*i)
      if(!i)box(gate,0xc66732,0,1.29,0,.88,.24,.45)
    }
    box(gate,0x573324,0,1.78,0,.048,.67,.048)
    box(gate,x>0?0xffbf44:0xe2331a,.19,1.99,0,.41,.24,.04)
  }
  function crossing(z){
    const planks=[]
    for(let i=0;i<13;i++){
      const g=group(root);g.position.set((i-6)*.193,.15,z);planks.push(g)
      box(g,i%2?0xbd7737:0xd89648,0,0,0,.184,.1,.94)
      if(i%3===0)for(const side of [-1,1])
        box(g,0x693724,0,-.052,.45*side,.078,.59,.078)
    }
    return planks
  }
  crossing(-1.47)
  const short=crossing(.75)
  const routes=[false,true].map(near=>[0,1].map(i=>{
    const z=(near?.75:-1.47)+(i?-.156:.156),color=i?0xff543d:0x54f7ff
    const points=[[-2.56,i?-.42:.6],[-1.65,z],[1.58,z],[2.25,i?-.32:.54]]
    const path=new T.CatmullRomCurve3(points.map(([x,z])=>vec(x,.286,z)),false,'catmullrom',.18)
    const line=shape(root,new T.TubeGeometry(path,72,.038,6,false),color,0,0,0,false)
    const pieces=[0,1,2].map(()=>shape(root,new T.OctahedronGeometry(.115),color,0,0,0,false))
    return {path,line,pieces}
  }))
  let open=0,clock=0
  return {eye:[2,7.6,10],height:.35,size:5.82,width:8.72,
    update(index,t,k,dt){
      open+=(index-open)*k;clock+=dt
      short.forEach((p,i)=>{
        const a=T.MathUtils.smoothstep(open,i*.044,.47+i*.044)
        p.visible=a>.01;p.scale.y=a;p.position.y=.15-1.12*(1-a)
      })
      routes.forEach((pair,j)=>pair.forEach(({path,line,pieces},i)=>{
        const visible=(open>.8)===!!j
        line.visible=visible
        pieces.forEach((m,l)=>{
          m.visible=visible
          if(visible)m.position.copy(path.getPointAt((clock/(j?2+i:6+i)+l*.08+i*.32)%1))
        })
      }))
    }}
}

// Both exhibits reuse one GPU context. Nothing renders off screen.
let renderer
const exhibits=[]
window.mountExhibit=function(host,index,initial,reduced){
  if(!renderer){
    const canvas=document.createElement('canvas')
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
    if(!context)return
    renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
  }
  const canvas=renderer.domElement
  const scene=exhibits[index]??=new T.Scene()
  if(!scene.setup){
    scene.add(new T.HemisphereLight(0xe4f5ff,0xb4cded,1.78))
    for(const [color,power,pos] of [[0xfff1cb,2.32,[-3,6,1]],[0xb4ebff,2.1,[2,3,-4]]]){
      const light=new T.DirectionalLight(color,power);light.position.set(...pos);scene.add(light)
    }
    const root=group(scene)
    scene.setup={root,...(index?village:snow)(root)}
  }
  const {root,eye,height,size,width,update}=scene.setup
  const camera=new T.OrthographicCamera(-1,1,1,-1,.01,70)
  camera.position.set(...eye);camera.lookAt(0,height,0)
  host.prepend(canvas)
  let raf=0,visible=false,last=0,start=0,target=0,angle=0,drag=null,value=initial,remaining=1
  function draw(now){
    raf=0
    if(!visible||document.hidden||!host.isConnected)return
    const dt=Math.min(.06,(now-last)*.001)
    if(dt<.023&&!reduced){request();return}
    last=now;start+=dt
    const k=reduced?1:1-Math.exp(-dt*9)
    angle+=(target-angle)*k
    root.rotation.y=angle+(reduced||drag?0:Math.sin(start*.75)*(index?.035:.116))
    update(value,reduced?0:start,k,reduced?0:dt)
    renderer.render(scene,camera)
    remaining-=dt
    if(!reduced&&(remaining>0||index||drag))request()
  }
  function request(){if(!raf)raf=requestAnimationFrame(draw)}
  function resize(){
    const w=host.clientWidth,h=host.clientHeight
    if(!w||!h)return
    const r=w/h,d=Math.max(size,width/r)*.5
    Object.assign(camera,{left:-d*r,right:d*r,top:d,bottom:-d});camera.updateProjectionMatrix()
    renderer.setSize(w,h,false);request()
  }
  const sizeObserver=new ResizeObserver(resize)
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()})
  const resume=()=>{remaining=4;request()}
  document.addEventListener('visibilitychange',resume)
  sizeObserver.observe(host);observer.observe(host);resize()
  canvas.onpointerdown=e=>{drag={x:e.clientX,angle:target};canvas.setPointerCapture(e.pointerId)}
  canvas.onpointermove=e=>{if(drag){target=drag.angle+(e.clientX-drag.x)*.012;resume()}}
  canvas.onlostpointercapture=()=>{drag=null;resume()}
  return {
    set(i){value=i;resume()},
    turn(d){target=d?target+d:0;resume()},
    dispose(){
      cancelAnimationFrame(raf);sizeObserver.disconnect();observer.disconnect()
      document.removeEventListener('visibilitychange',resume)
      canvas.onpointermove=canvas.onpointerdown=canvas.onlostpointercapture=null
      canvas.remove()
    }
  }
}
