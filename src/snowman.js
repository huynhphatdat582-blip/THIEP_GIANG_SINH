import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export function addSnowman(root){
  const man=new T.Group();
  man.name='Người tuyết';
  man.position.set(-3.36,0,.46);
  man.rotation.y=.47;
  root.add(man);
  const batches=new Map();
  function part(color,geo,x,y,z,rz=0,rx=0){
    geo.rotateX(rx).rotateZ(rz).translate(x,y,z);
    if(!batches.has(color)) batches.set(color,[]);
    batches.get(color).push(geo.index?geo.toNonIndexed():geo);
  }
  const snow=0xfffaff,pink=0xce3669,blush=0xffa2bf,dark=0x291a29,wood=0x643a36;
  function ball(c,x,y,z,w,h=w,d=w){
    part(c,new T.SphereGeometry(1,20,14).scale(w,h,d),x,y,z);
  }
  ball(snow,0,.43,0,.52,.49,.49);
  ball(snow,0,1.12,0,.39,.37,.37);
  for(const side of [-1,1]){
    ball(dark,side*.126,1.16,.348,.036);
    ball(snow,side*.126-.009,1.17,.38,.009);
    ball(blush,side*.213,1.078,.307,.064,.033,.014);
    part(wood,new T.CylinderGeometry(.019,.028,.56,7),side*.555,.79,0,-side*.93);
    part(wood,new T.CylinderGeometry(.014,.02,.18,7),side*.69,.975,0,-side*.23);
  }
  for(let i=-2;i<=2;i++)ball(dark,i*.048,.985+.012*i*i,.344,.014);
  part(0xff762e,new T.ConeGeometry(.055,.235,12),0,1.078,.465,0,Math.PI/2);
  for(const y of [.26,.45,.64])ball(dark,0,y,.49*Math.sqrt(1-((y-.43)/.49)**2),.039);
  part(pink,new T.TorusGeometry(.329,.09,10,40),0,.846,0,0,Math.PI/2);
  part(pink,new T.CapsuleGeometry(.075,.32,5,12),.205,.66,.424,.24);
  for(const y of [.52,.58])part(blush,new T.CylinderGeometry(.077,.077,.027,16),.205+(.66-y)*.24,y,.424,.24);
  ball(pink,-.035,1.388,0,.36,.313,.352);
  part(blush,new T.TorusGeometry(.34,.066,10,44),0,1.335,0,.105,Math.PI/2);
  ball(snow,-.138,1.7,0,.113);
  for(const [color,parts] of batches){
    const mesh=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({color,roughness:color===dark?.28:.84}));
    man.add(mesh);
    parts.forEach(g=>g.dispose());
  }
  const shadow=new T.Mesh(new T.CircleGeometry(.49,36),new T.MeshBasicMaterial({color:0x192036,transparent:true,opacity:.29,depthWrite:false}));
  shadow.rotation.x=-Math.PI/2;
  man.add(shadow);
}
