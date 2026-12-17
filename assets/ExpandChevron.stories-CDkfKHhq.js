import{i as e,s as t}from"./preload-helper-xPQekRTU.js";import{Wr as n,_ as r,b as i,bo as a,dt as o,v as s,y as c}from"./iframe-B4lS6KeE.js";import{n as l,t as u}from"./ExpandChevron-h0ztbhp1.js";var d,f,p,m,h,g,_,v;e((()=>{i(),d=t(a(),1),l(),r(),f=e=>c(o,{direction:`row`,spacing:2,alignItems:`center`,justifyContent:`center`,height:`100%`,children:[s(u,{...e,fontSize:`small`}),s(u,{...e}),s(u,{...e,fontSize:`large`})]}),p=()=>{let[e,t]=(0,d.useState)(!1);return s(o,{alignItems:`center`,justifyContent:`center`,height:`100%`,children:s(n,{variant:`link`,onClick:()=>t(e=>!e),endIcon:s(u,{expanded:e}),children:`Details`})})},m=f.bind({}),m.args={expanded:!1},h=f.bind({}),h.args={expanded:!0},g=p.bind({}),_={component:u,title:`Components/Data Display/ExpandChevron`},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`args => <Stack direction="row" spacing={2} alignItems="center" justifyContent="center" height="100%">
    <ExpandChevron {...args} fontSize="small" />
    <ExpandChevron {...args} />
    <ExpandChevron {...args} fontSize="large" />
  </Stack>`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`args => <Stack direction="row" spacing={2} alignItems="center" justifyContent="center" height="100%">
    <ExpandChevron {...args} fontSize="small" />
    <ExpandChevron {...args} />
    <ExpandChevron {...args} fontSize="large" />
  </Stack>`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
  const [expanded, setExpanded] = useState(false);
  return <Stack alignItems="center" justifyContent="center" height="100%">
      <Button variant="link" onClick={() => setExpanded(isExpanded => !isExpanded)} endIcon={<ExpandChevron expanded={expanded} />}>
        Details
      </Button>
    </Stack>;
}`,...g.parameters?.docs?.source}}},v=[`Collapsed`,`Expanded`,`Toggle`]}))();export{m as Collapsed,h as Expanded,g as Toggle,v as __namedExportsOrder,_ as default};