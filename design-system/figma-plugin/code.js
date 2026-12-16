// Chayananda DS Sync — local Figma development plugin, no network or credentials.
const BASE = {"schemaVersion":1,"activeTheme":"A","themes":{"A":{"colorScheme":"dark","googleFonts":["Inter:wght@400;500;600","Inter Tight:wght@500;600;700","JetBrains Mono:wght@400;500"],"tokens":{"--bg":"#08090b","--bg-elev":"#0f1013","--panel":"#121317","--panel-2":"#17181d","--line":"rgba(255, 255, 255, 0.08)","--line-strong":"rgba(255, 255, 255, 0.14)","--fg":"#f4f4f6","--fg-2":"#b4b6bf","--fg-3":"#7d808b","--accent":"#8b8cf8","--accent-2":"#b6a6ff","--accent-ink":"#0b0b1a","--good":"#4cc38a","--warm":"#f2a65a","--font-display":"\"Inter Tight\", \"Inter\", ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif","--font-body":"\"Inter\", ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif","--font-mono":"\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace","--step--1":"0.8125rem","--step-0":"1rem","--step-1":"1.125rem","--step-2":"1.375rem","--step-3":"clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)","--step-4":"clamp(2.2rem, 1.4rem + 3.2vw, 3.6rem)","--step-5":"clamp(2.6rem, 1.3rem + 5.4vw, 5.2rem)","--gutter":"max(20px, env(safe-area-inset-left, 0px))","--gutter-r":"max(20px, env(safe-area-inset-right, 0px))","--maxw":"1200px","--r-sm":"8px","--r-md":"14px","--r-lg":"22px","--ease":"cubic-bezier(.2, .7, .2, 1)","--button-bg":"rgba(255,255,255,.04)","--button-hover-bg":"rgba(255,255,255,.08)","--button-hover-border":"rgba(255,255,255,.22)","--button-primary-bg":"var(--fg)","--button-primary-ink":"#0a0a0c","--button-primary-hover-bg":"#fff","--button-primary-shadow":"0 1px 0 rgba(255,255,255,.5) inset, 0 8px 28px color-mix(in srgb, var(--accent) 25%, transparent)","--button-height":"40px","--button-radius":"10px","--button-padding-x":"16px","--button-gap":"8px","--button-font-size":"14px","--button-font-weight":"500","--button-letter-spacing":"-0.005em"}},"B":{"colorScheme":"dark","googleFonts":["Inter:wght@400;500;600","Inter Tight:wght@500;600;700","JetBrains Mono:wght@400;500"],"tokens":{"--bg":"#08090b","--bg-elev":"#0f1013","--panel":"#121317","--panel-2":"#17181d","--line":"rgba(255, 255, 255, 0.08)","--line-strong":"rgba(255, 255, 255, 0.14)","--fg":"#f4f4f6","--fg-2":"#b4b6bf","--fg-3":"#7d808b","--accent":"#8b8cf8","--accent-2":"#b6a6ff","--accent-ink":"#0b0b1a","--good":"#4cc38a","--warm":"#f2a65a","--font-display":"\"Inter Tight\", \"Inter\", ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif","--font-body":"\"Inter\", ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif","--font-mono":"\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace","--step--1":"0.8125rem","--step-0":"1rem","--step-1":"1.125rem","--step-2":"1.375rem","--step-3":"clamp(1.6rem, 1.2rem + 1.6vw, 2.25rem)","--step-4":"clamp(2.2rem, 1.4rem + 3.2vw, 3.6rem)","--step-5":"clamp(2.6rem, 1.3rem + 5.4vw, 5.2rem)","--gutter":"max(20px, env(safe-area-inset-left, 0px))","--gutter-r":"max(20px, env(safe-area-inset-right, 0px))","--maxw":"1200px","--r-sm":"8px","--r-md":"14px","--r-lg":"22px","--ease":"cubic-bezier(.2, .7, .2, 1)","--button-bg":"rgba(255,255,255,.04)","--button-hover-bg":"rgba(255,255,255,.08)","--button-hover-border":"rgba(255,255,255,.22)","--button-primary-bg":"var(--fg)","--button-primary-ink":"#0a0a0c","--button-primary-hover-bg":"#fff","--button-primary-shadow":"0 1px 0 rgba(255,255,255,.5) inset, 0 8px 28px color-mix(in srgb, var(--accent) 25%, transparent)","--button-height":"40px","--button-radius":"10px","--button-padding-x":"16px","--button-gap":"8px","--button-font-size":"14px","--button-font-weight":"500","--button-letter-spacing":"-0.005em"}}}};
figma.showUI(__html__, {width:520,height:560});
function cssColor(v) {
  const rgb=[v.r,v.g,v.b].map(n=>Math.round(n*255));
  const a=v.a===undefined?1:v.a;
  return a>=.99999?'#'+rgb.map(n=>n.toString(16).padStart(2,'0')).join(''):'rgba('+rgb.join(', ')+', '+Number(a.toFixed(4))+')';
}
async function exportTokens(active) {
  const collections=await figma.variables.getLocalVariableCollectionsAsync();
  const c=collections.find(x=>x.name==='Portfolio / Theme');
  if(!c)throw Error('Missing Portfolio / Theme collection');
  const variables=(await figma.variables.getLocalVariablesAsync()).filter(x=>x.variableCollectionId===c.id);
  const all=await figma.variables.getLocalVariablesAsync();
  const index=new Map(all.map(v=>[v.id,v]));
  const collectionIndex=new Map(collections.map(x=>[x.id,x]));
  function resolveColor(variable, modeName, seen=new Set()) {
    if(seen.has(variable.id))throw Error('Circular variable alias: '+variable.name);
    const owner=collectionIndex.get(variable.variableCollectionId);
    if(!owner)throw Error('Unknown collection: '+variable.name);
    const m=owner.modes.find(x=>x.name===modeName)||owner.modes.find(x=>x.modeId===owner.defaultModeId);
    if(!m)throw Error('No mode: '+variable.name);
    const value=variable.valuesByMode[m.modeId];
    if(value && value.type==='VARIABLE_ALIAS'){const next=index.get(value.id);if(!next)throw Error('Missing alias: '+variable.name);return resolveColor(next,modeName,new Set([...seen,variable.id]));}
    if(!value||typeof value.r!=='number')throw Error('Invalid color: '+variable.name);
    return value;
  }
  const result=JSON.parse(JSON.stringify(BASE));
  if(!['A','B'].includes(active))throw Error('Select A or B');
  result.activeTheme=active;
  for(const m of c.modes){
    if(!result.themes[m.name])continue;
    const target=result.themes[m.name],seen=new Set();
    for(const v of variables){
      const [key,format]=v.description.split(' | ');
      if(!(key in target.tokens))continue;
      if(seen.has(key))throw Error('Duplicate '+key);
      seen.add(key);
      const val=v.valuesByMode[m.modeId];
      if(val===undefined)throw Error('Missing '+key+' in '+m.name);
      let out;
      if(val && typeof val==='object' && val.type==='VARIABLE_ALIAS'){
        const ref=index.get(val.id);
        if(!ref)throw Error('External alias is unsupported: '+key);
        const refKey=ref.description.split(' | ')[0];
        if(refKey in target.tokens)out='var('+refKey+')';
        else if(format==='color')out=cssColor(resolveColor(ref,m.name));
        else throw Error('Unmapped alias '+refKey);
      }else if(format==='color')out=cssColor(val);
      else if(format==='px')out=String(val)+'px';
      else if(format==='rem')out=String(val/16)+'rem';
      else if(format==='number')out=String(val);
      else if(format==='font'){
        if(typeof val!=='string'||!val.trim()||/[";{}\n\r]/.test(val))throw Error('Invalid font family '+key);
        const orig=target.tokens[key];
        const old=orig.split('"')[1];
        out=orig.replace('"'+old+'"','"'+val+'"');
        if(val!==old){
          const i=target.googleFonts.findIndex(f=>f.startsWith(old+':'));
          if(i>=0)target.googleFonts[i]=val+target.googleFonts[i].slice(old.length);
        }
      }else out=String(val);
      target.tokens[key]=out;
    }
    for(const key of Object.keys(target.tokens))if(!seen.has(key))throw Error('Missing mapped token '+key+' in '+m.name);
  }
  for(const name of ['A','B'])if(!c.modes.some(m=>m.name===name))throw Error('Missing mode '+name);
  return result;
}
figma.ui.onmessage=async msg=>{
  try{
    if(msg.type==='export')figma.ui.postMessage({type:'result',json:JSON.stringify(await exportTokens(msg.active),null,2)+'\n'});
    if(msg.type==='close')figma.closePlugin();
  }catch(e){figma.ui.postMessage({type:'error',message:String(e.message||e)});}
};
