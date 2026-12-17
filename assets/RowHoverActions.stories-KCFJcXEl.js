import{i as e}from"./preload-helper-xPQekRTU.js";import{Li as t,Wr as n,Xi as r,_ as i,b as a,dt as o,v as s,y as c}from"./iframe-DJpOAyXu.js";var l,u,d,f,p=e((()=>{a(),i(),l=`RowHoverActions-root`,u=32,d={[`&:hover .${l}, &:focus-visible .${l}, &:has(:focus-visible) .${l}`]:{opacity:1,pointerEvents:`auto`}},f=({children:e})=>s(o,{className:l,direction:`row`,spacing:1,alignItems:`center`,sx:{"@media (hover: none)":{opacity:1,pointerEvents:`auto`},backgroundColor:`inherit`,bottom:0,maskImage:`linear-gradient(to right, transparent, black ${u}px)`,opacity:0,paddingLeft:({spacing:e})=>`calc(${u}px + ${e(1)})`,paddingRight:1,pointerEvents:`none`,position:`absolute`,right:0,top:0},children:e});try{d.displayName=`SHOW_ROW_HOVER_ACTIONS_SX`,d.__docgenInfo={description:"What a row adds to its `sx` to show its `RowHoverActions`: on hover, and on keyboard focus only. A dialog opened from\nthe row gives it the focus back on closing: a plain focus would leave the actions on a row the pointer has left.",displayName:`SHOW_ROW_HOVER_ACTIONS_SX`,filePath:`/home/runner/work/design-system/design-system/src/components/DataDisplay/RowHoverActions/RowHoverActions.tsx`,methods:[],props:{},tags:{}}}catch{}try{f.displayName=`RowHoverActions`,f.__docgenInfo={description:`The buttons of a row, laid over its end and hidden until the row shows them (\`SHOW_ROW_HOVER_ACTIONS_SX\`): the rest
of the time the row's content keeps the whole width, and fades out under them once shown. They stay shown where
nothing hovers (a touch screen). The row is positioned and its background opaque, hover included: the actions take
it, so that the content under them does not show through.`,displayName:`RowHoverActions`,filePath:`/home/runner/work/design-system/design-system/src/components/DataDisplay/RowHoverActions/RowHoverActions.tsx`,methods:[],props:{},tags:{}}}catch{}})),m,h,g,_,v,y,b,x;e((()=>{a(),p(),i(),m=[{id:`1`,label:`Excavator 8t`,supplier:`Loxam — Lyon Gerland`},{id:`2`,label:`Telehandler 14m`,supplier:`Kiloutou — Villeurbanne`},{id:`3`,label:`Aerial work platform 12m`,supplier:`Boels — Vénissieux`}],h=()=>s(o,{alignItems:`center`,justifyContent:`center`,height:`100%`,children:s(o,{sx:{maxWidth:520,width:`100%`},children:m.map(({id:e,label:i,supplier:a})=>c(r,{component:`div`,sx:{...d,"&:hover":{backgroundColor:`grey.50`},backgroundColor:`background.paper`,borderBottom:1,borderColor:`divider`,justifyContent:`space-between`,paddingX:2,paddingY:1.5,position:`relative`},children:[s(t,{variant:`body2`,children:i}),s(t,{variant:`body2`,color:`text.secondary`,children:a}),c(f,{children:[s(n,{size:`small`,variant:`outlined`,color:`inherit`,onClick:e=>e.stopPropagation(),children:`Extend`}),s(n,{size:`small`,variant:`contained`,onClick:e=>e.stopPropagation(),children:`Return`})]})]},e))})}),g=h.bind({}),g.args={},_=[`xSmall`,`small`,`medium`],v=()=>s(o,{alignItems:`center`,justifyContent:`center`,height:`100%`,children:s(o,{sx:{maxWidth:520,width:`100%`},children:_.map(e=>c(r,{component:`div`,sx:{...d,"&:hover":{backgroundColor:`grey.50`},backgroundColor:`background.paper`,borderBottom:1,borderColor:`divider`,justifyContent:`space-between`,minHeight:52,paddingX:2,position:`relative`},children:[c(t,{variant:`body2`,children:[`Buttons `,e]}),s(t,{variant:`body2`,color:`text.secondary`,children:`Hover the row`}),c(f,{children:[s(n,{size:e,variant:`outlined`,color:`inherit`,onClick:e=>e.stopPropagation(),children:`Extend`}),s(n,{size:e,variant:`contained`,onClick:e=>e.stopPropagation(),children:`Return`})]})]},e))})}),y=v.bind({}),y.args={},b={component:f,title:`Components/Data Display/RowHoverActions`},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => <Stack alignItems="center" justifyContent="center" height="100%">
    <Stack sx={{
    maxWidth: 520,
    width: "100%"
  }}>
      {rows.map(({
      id,
      label,
      supplier
    }) => <ButtonBase key={id} component="div" sx={{
      ...SHOW_ROW_HOVER_ACTIONS_SX,
      "&:hover": {
        backgroundColor: "grey.50"
      },
      backgroundColor: "background.paper",
      borderBottom: 1,
      borderColor: "divider",
      justifyContent: "space-between",
      paddingX: 2,
      paddingY: 1.5,
      position: "relative"
    }}>
          <Typography variant="body2">{label}</Typography>
          <Typography variant="body2" color="text.secondary">
            {supplier}
          </Typography>
          <RowHoverActions>
            <Button size="small" variant="outlined" color="inherit" onClick={event => event.stopPropagation()}>
              Extend
            </Button>
            <Button size="small" variant="contained" onClick={event => event.stopPropagation()}>
              Return
            </Button>
          </RowHoverActions>
        </ButtonBase>)}
    </Stack>
  </Stack>`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => <Stack alignItems="center" justifyContent="center" height="100%">
    <Stack sx={{
    maxWidth: 520,
    width: "100%"
  }}>
      {BUTTON_SIZES.map(size => <ButtonBase key={size} component="div" sx={{
      ...SHOW_ROW_HOVER_ACTIONS_SX,
      "&:hover": {
        backgroundColor: "grey.50"
      },
      backgroundColor: "background.paper",
      borderBottom: 1,
      borderColor: "divider",
      justifyContent: "space-between",
      minHeight: 52,
      paddingX: 2,
      position: "relative"
    }}>
          <Typography variant="body2">Buttons {size}</Typography>
          <Typography variant="body2" color="text.secondary">
            Hover the row
          </Typography>
          <RowHoverActions>
            <Button size={size} variant="outlined" color="inherit" onClick={event => event.stopPropagation()}>
              Extend
            </Button>
            <Button size={size} variant="contained" onClick={event => event.stopPropagation()}>
              Return
            </Button>
          </RowHoverActions>
        </ButtonBase>)}
    </Stack>
  </Stack>`,...y.parameters?.docs?.source}}},x=[`Basic`,`Sizes`]}))();export{g as Basic,y as Sizes,x as __namedExportsOrder,b as default};