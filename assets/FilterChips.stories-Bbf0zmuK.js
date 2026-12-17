import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{Yr as n,_ as r,b as i,bo as a,dt as o,v as s,y as c}from"./iframe-R3jjla3o.js";import{n as l,t as u}from"./LogoAvatar-DJfbMULx.js";import{n as d,t as f}from"./ChipFilter-6vM2jKsD.js";import{n as p,t as m}from"./ScrollFadeRow-C5OG5-6z.js";var h,g=e((()=>{i(),d(),r(),h=({options:e,value:t,onToggle:n,size:r=`large`})=>e.length<=1&&!t.length?null:e.map(({id:e,label:i,count:a,picture:l})=>{let u=t.includes(e);return s(f,{size:r,label:l?c(o,{direction:`row`,spacing:.75,alignItems:`center`,component:`span`,children:[l,s(`span`,{children:i})]}):i,count:a,checked:u,disabled:a===0&&!u,onCheckedChange:()=>n(e)},e)});try{h.displayName=`FilterChips`,h.__docgenInfo={description:"A row of toggle chips filtering a list on the values it holds, each with its picture and its count. A single value\nfilters nothing, so the chips are offered only from two values, or once one is chosen. Renders the chips alone: the\nparent lays them out (a `ScrollFadeRow`, a `Stack`).",displayName:`FilterChips`,filePath:`/home/runner/work/design-system/design-system/src/components/Inputs/FilterChips/FilterChips.tsx`,methods:[],props:{options:{defaultValue:null,declarations:[{fileName:`design-system/src/components/Inputs/FilterChips/FilterChips.tsx`,name:`FilterChipsProps`}],description:`The values to filter on, in the order they are offered`,name:`options`,parent:{fileName:`design-system/src/components/Inputs/FilterChips/FilterChips.tsx`,name:`FilterChipsProps`},required:!0,tags:{},type:{name:`FilterChipOption[]`}},value:{defaultValue:null,declarations:[{fileName:`design-system/src/components/Inputs/FilterChips/FilterChips.tsx`,name:`FilterChipsProps`}],description:`The ids of the values chosen`,name:`value`,parent:{fileName:`design-system/src/components/Inputs/FilterChips/FilterChips.tsx`,name:`FilterChipsProps`},required:!0,tags:{},type:{name:`string[]`}},onToggle:{defaultValue:null,declarations:[{fileName:`design-system/src/components/Inputs/FilterChips/FilterChips.tsx`,name:`FilterChipsProps`}],description:`Called with the id of the chip clicked: a click keeps the value, a second one lets it go`,name:`onToggle`,parent:{fileName:`design-system/src/components/Inputs/FilterChips/FilterChips.tsx`,name:`FilterChipsProps`},required:!0,tags:{},type:{name:`(id: string) => void`}},size:{defaultValue:{value:`large`},declarations:[{fileName:`design-system/src/components/Inputs/FilterChips/FilterChips.tsx`,name:`FilterChipsProps`}],description:``,name:`size`,parent:{fileName:`design-system/src/components/Inputs/FilterChips/FilterChips.tsx`,name:`FilterChipsProps`},required:!1,tags:{},type:{name:`enum`,raw:`OverridableStringUnion<"small" | "medium", ChipPropsSizeOverrides>`,value:[{value:`"small"`},{value:`"xSmall"`},{value:`"medium"`},{value:`"large"`},{value:`"tiny"`},{value:`"xLarge"`}]}}},tags:{}}}catch{}})),_,v,y,b,x,S,C,w,T,E,D;e((()=>{i(),_=t(a(),1),l(),g(),p(),r(),v=[{count:12,id:`loxam`,label:`Loxam`},{count:7,id:`kiloutou`,label:`Kiloutou`},{count:3,id:`boels`,label:`Boels`},{count:0,id:`hertz`,label:`Hertz Equipment`},{count:1,id:`salti`,label:`Salti`}],y=[`e30613`,`f39200`,`00843d`,`ffd200`,`1d4f91`],b=v.map((e,t)=>({...e,picture:s(u,{size:16,src:`https://placehold.co/32x32/${y[t]}/${y[t]}/png`,alt:String(e.label)})})),x=e=>{let[t,r]=(0,_.useState)([]),i=e=>r(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]);return s(o,{alignItems:`center`,justifyContent:`center`,height:`100%`,children:s(n,{sx:{maxWidth:480,width:`100%`},children:s(m,{children:s(h,{...e,value:t,onToggle:i})})})})},S=x.bind({}),S.args={options:v},C=x.bind({}),C.args={options:b},w=x.bind({}),w.args={options:v,size:`medium`},T=x.bind({}),T.args={options:v.slice(0,1)},E={component:h,title:`Components/Inputs/FilterChips`},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState<string[]>([]);
  const toggle = (id: string) => setValue(ids => ids.includes(id) ? ids.filter(chosen => chosen !== id) : [...ids, id]);
  return <Stack alignItems="center" justifyContent="center" height="100%">
      <Box sx={{
      maxWidth: 480,
      width: "100%"
    }}>
        <ScrollFadeRow>
          <FilterChips {...args} value={value} onToggle={toggle} />
        </ScrollFadeRow>
      </Box>
    </Stack>;
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState<string[]>([]);
  const toggle = (id: string) => setValue(ids => ids.includes(id) ? ids.filter(chosen => chosen !== id) : [...ids, id]);
  return <Stack alignItems="center" justifyContent="center" height="100%">
      <Box sx={{
      maxWidth: 480,
      width: "100%"
    }}>
        <ScrollFadeRow>
          <FilterChips {...args} value={value} onToggle={toggle} />
        </ScrollFadeRow>
      </Box>
    </Stack>;
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState<string[]>([]);
  const toggle = (id: string) => setValue(ids => ids.includes(id) ? ids.filter(chosen => chosen !== id) : [...ids, id]);
  return <Stack alignItems="center" justifyContent="center" height="100%">
      <Box sx={{
      maxWidth: 480,
      width: "100%"
    }}>
        <ScrollFadeRow>
          <FilterChips {...args} value={value} onToggle={toggle} />
        </ScrollFadeRow>
      </Box>
    </Stack>;
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState<string[]>([]);
  const toggle = (id: string) => setValue(ids => ids.includes(id) ? ids.filter(chosen => chosen !== id) : [...ids, id]);
  return <Stack alignItems="center" justifyContent="center" height="100%">
      <Box sx={{
      maxWidth: 480,
      width: "100%"
    }}>
        <ScrollFadeRow>
          <FilterChips {...args} value={value} onToggle={toggle} />
        </ScrollFadeRow>
      </Box>
    </Stack>;
}`,...T.parameters?.docs?.source}}},D=[`Basic`,`WithPictures`,`Medium`,`SingleValue`]}))();export{S as Basic,w as Medium,T as SingleValue,C as WithPictures,D as __namedExportsOrder,E as default};