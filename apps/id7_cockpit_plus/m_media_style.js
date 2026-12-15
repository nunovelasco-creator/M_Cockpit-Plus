'use strict';
// M_Cockpit Plus: decorative frame only. Does not touch any cluster layer,
// speedometer, warning, diagnostic, source selection or artwork pixels.
// Draw inside the pre-existing media-widget canvas around its 176px cover.
function paintMediaFrame(cv,x,y,side) {
    if (!cv || typeof cv.fillRect !== 'function' || side !== 176 ||
        x < 8 || y < 8 || x+side+8 > cv.w || y+side+8 > cv.h) return false;
    const left=x-6, top=y-6, width=side+12, edge=6;
    // Graphite bevel, carbon weave in the narrow border; centre is untouched.
    cv.fillRect(left,top,width,edge,'#303944');
    cv.fillRect(left,y+side,width,edge,'#15191f');
    cv.fillRect(left,y,edge,side,'#232a33');
    cv.fillRect(x+side,y,edge,side,'#151a22');
    for(let i=0;i<side;i+=8) {
        const n=Math.min(8,side-i);
        cv.fillRect(x+i,top+2,n,2,(i/8)%2?'#20252b':'#414a53');
        cv.fillRect(left+2,y+i,2,n,(i/8)%2?'#20252b':'#414a53');
    }
    cv.fillRect(left,top,width,1,'#667281');
    cv.fillRect(left,y+side+5,width,1,'#080c11');
    const cols=['#56bceb','#2654a9','#e52b43'];
    cols.forEach((c,i)=>cv.fillRect(x+5+i*12,top+1,10,3,c));
    return true;
}
module.exports={paintMediaFrame};
