/* Conservative, edge-aware connected-region selection. No external photo transfer. */
(function(root){
  function wallRegion(data,w,h,x,y,tolerance,limit=.60) {
    const n=w*h,seed=y*w+x,queue=new Int32Array(n),seen=new Uint8Array(n),selected=new Uint8Array(n);
    const ro=data[seed*4],go=data[seed*4+1],bo=data[seed*4+2];
    let head=0,tail=0,minX=x,maxX=x,minY=y,maxY=y;
    const edge=Math.max(9,tolerance*.68),lumLimit=tolerance*1.25;
    function add(p,from){
      if(seen[p])return;
      const i=p*4,j=from*4,r=data[i],g=data[i+1],b=data[i+2];
      if(data[i+3]===0){seen[p]=1;return;}
      const dr=r-ro,dg=g-go,db=b-bo,dl=.2126*dr+.7152*dg+.0722*db;
      if(Math.abs(dl)>lumLimit||Math.max(Math.abs(dr-dg),Math.abs(dg-db),Math.abs(db-dr))>tolerance*.95||Math.hypot(dr,dg,db)>tolerance*2){seen[p]=1;return;}
      // Do not mark an edge-rejected pixel visited; a smoother adjacent path may reach it.
      if(from!==p && (Math.max(Math.abs(r-data[j]),Math.abs(g-data[j+1]),Math.abs(b-data[j+2]))>edge))return;
      seen[p]=1;selected[p]=1;queue[tail++]=p;
      const px=p%w,py=(p/w)|0; minX=Math.min(minX,px);maxX=Math.max(maxX,px);minY=Math.min(minY,py);maxY=Math.max(maxY,py);
    }
    add(seed,seed);
    while(head<tail){
      if(tail>n*limit)return {tooLarge:true,count:tail};
      const p=queue[head++];
      if(p%w)add(p-1,p);if(p%w<w-1)add(p+1,p);if(p>=w)add(p-w,p);if(p<n-w)add(p+w,p);
    }
    const edges=(minX===0)+(maxX===w-1)+(minY===0)+(maxY===h-1);
    if(edges>=3&&tail>n*.55&&limit<.9)return {tooLarge:true,count:tail};
    return {selected,count:tail,tooLarge:false};
  }
  root.wallRegion=wallRegion;
  if(typeof module!=='undefined')module.exports=wallRegion;
})(typeof globalThis!=='undefined'?globalThis:this);
