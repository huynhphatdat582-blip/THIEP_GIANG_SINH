import * as T from "three";

// One mesh for all tapered sprigs. Local axes are radial, vertical and lateral.
export function makeBranches(cfg) {
  const positions=[], shades=[];
  let seed=219;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let layer=0;layer<12;layer++){
    const h=.053+layer*.079, n=19-layer;
    const radius=cfg.baseRadius*(1-h)**.84;
    for(let j=0;j<n;j++){
      const angle=(j+random()*.23)*Math.PI*2/n+layer*2.4;
      const x=Math.cos(angle), z=Math.sin(angle);
      const extent=radius*(.94+.15*random());
      const y=cfg.baseY+cfg.height*h+(random()-.5)*.15;
      const scale=(1-.55*h);
      function vertex(u,v,w,tone){
        positions.push(x*u-z*w,y+v,z*u+x*w);
        shades.push(tone);
      }
      function stem(t){return .43*scale*(1-t)**2-.18*scale*t+.09*scale*t**8;}
      for(let k=0;k<17;k++){
        const t=k/17, u=extent*(.28+.72*t), v=stem(t);
        const len=scale*(.11+.28*(1-t)**.65);
        const shade=.15+.44*t+random()*.12;
        for(const side of [-1,1]){
          const spread=side*len*(.73+random()*.35);
          const rise=len*(random()-.33);
          for(let m=0;m<7;m++){
            const f=m/7, a=u+len*.48*f, b=v+rise*f, c=spread*f;
            const needle=scale*(.095+.105*random())*(1-.28*f);
            const tip=shade+.19+random()*.17;
            vertex(a,b-.019*scale,c,shade);
            vertex(a,b+.019*scale,c+side*.045*scale,shade);
            vertex(a+needle,b+needle*(random()-.46),c+needle*side*.45,tip);
            vertex(a,b,c-.032*scale,shade);
            vertex(a,b,c+.032*scale,shade);
            vertex(a+needle*.85,b+needle*.42,c+needle*side*.26,tip);
          }
        }
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  const colors=new T.BufferAttribute(new Float32Array(positions.length),3);
  geo.setAttribute('color',colors);
  const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));
  function tint(palette){
    const low=new T.Color(palette[0]).multiplyScalar(.24);
    const high=new T.Color(palette[3]), color=new T.Color();
    shades.forEach((v,i)=>{
      color.lerpColors(low,high,v*v*.78);
      colors.setXYZ(i,color.r,color.g,color.b);
    });
    colors.needsUpdate=true;
  }
  return {mesh,tint};
}
