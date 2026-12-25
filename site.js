'use strict';
(() => {
const $ = q => document.querySelector(q);
const all = q => [...document.querySelectorAll(q)];
const products = [
  {
    "id": "t8",
    "name": [
      "T8 线性植物灯",
      "T8 LED grow light"
    ],
    "short": [
      "为多层种植架补光，白光、红光和蓝光可独立调节",
      "Adjust white, red and blue light independently on growing racks."
    ],
    "desc": [
      "这款线性灯采用双排灯珠，适合安装在育苗架或多层种植架上。从育苗到开花，可按作物需求调整光色比例、亮度和每日光照时长。",
      "This linear fixture has two rows of LEDs for propagation benches and multi-tier racks. Adjust the light mix, brightness and daily lighting hours as plants grow from seedlings to flowering."
    ],
    "specs": [
      [
        [
          "型号",
          "Model"
        ],
        [
          "T8YT-DIM-RWB544",
          "T8YT-DIM-RWB544"
        ]
      ],
      [
        [
          "灯具长度",
          "Length"
        ],
        [
          "1.2 m",
          "1.2 m"
        ]
      ],
      [
        [
          "额定功率",
          "Rated power"
        ],
        [
          "30 W",
          "30 W"
        ]
      ],
      [
        [
          "防护等级",
          "Ingress protection"
        ],
        [
          "IP65",
          "IP65"
        ]
      ],
      [
        [
          "发光角度",
          "Beam angle"
        ],
        [
          "120°",
          "120°"
        ]
      ],
      [
        [
          "交流输入",
          "AC input"
        ],
        [
          "85–265 V AC，50–60 Hz",
          "85–265 V AC, 50–60 Hz"
        ]
      ],
      [
        [
          "灯珠与调光",
          "LED layout and dimming"
        ],
        [
          "双排灯珠，三路独立调光",
          "Two rows, three independently dimmable channels"
        ]
      ],
      [
        [
          "白光通道",
          "White channel"
        ],
        [
          "4000 K",
          "4000 K"
        ]
      ],
      [
        [
          "红光与蓝光",
          "Red and blue channels"
        ],
        [
          "红光 660 nm，蓝光 450 nm",
          "Red 660 nm, blue 450 nm"
        ]
      ],
      [
        [
          "光合光子通量（PPF）",
          "Photon output (PPF)"
        ],
        [
          "60 μmol/s",
          "60 μmol/s"
        ]
      ],
      [
        [
          "光合光子效率（PPE）",
          "Photon efficacy (PPE)"
        ],
        [
          "2.0 μmol/J",
          "2.0 μmol/J"
        ]
      ],
      [
        [
          "控制接口",
          "Control interfaces"
        ],
        [
          "Bluetooth Mesh、RS-485 Modbus RTU",
          "Bluetooth Mesh, RS-485 Modbus RTU"
        ]
      ]
    ],
    "ask": [
      "请提供作物种类、种植架长宽和灯具到植株顶部的距离，方便我们模拟布光效果。",
      "Please share your crop, shelf length and width, and the distance from the light to the crop canopy so we can model light coverage."
    ],
    "group": "lighting",
    "images": [
      "linear",
      "detail",
      "ppfd"
    ]
  },
  {
    "id": "round",
    "name": [
      "圆形植物灯",
      "Circular LED grow light"
    ],
    "short": [
      "为种植区补光，用手机调节亮度和光色",
      "Fine-tune brightness and colour for your crops from your phone."
    ],
    "desc": [
      "圆形灯盘上的灯珠排成同心圆，可通过手机调节亮度和各色光的比例。选型时，我们会根据种植面积和安装高度与您确认灯具规格。",
      "The LEDs are arranged in concentric rings, and you can adjust brightness and colour balance from your phone. We’ll confirm the fixture specifications based on your growing area and mounting height."
    ],
    "specs": [
      [
        [
          "灯珠布局",
          "LED layout"
        ],
        [
          "同心环排列",
          "Concentric rings"
        ]
      ],
      [
        [
          "调节方式",
          "Control"
        ],
        [
          "手机调光",
          "Phone control"
        ]
      ],
      [
        [
          "调节项目",
          "Adjustments"
        ],
        [
          "亮度与各色光通道",
          "Brightness and colour channels"
        ]
      ],
      [
        [
          "型号与功率",
          "Model and wattage"
        ],
        [
          "按项目单独确认",
          "Confirmed for each project"
        ]
      ]
    ],
    "ask": [
      "请告诉我们您种什么作物、每盏灯需要覆盖多大面积，以及预计的安装高度。",
      "Please share your crop, the area each fixture needs to cover and the planned mounting height."
    ],
    "group": "lighting",
    "images": [
      "circular",
      "greenhouse",
      "test",
      "array",
      "mobile"
    ]
  },
  {
    "id": "control",
    "name": [
      "植物灯分区控制柜",
      "Grow light control cabinet"
    ],
    "short": [
      "为育苗区和成株区分别设置补光时段",
      "Set separate lighting schedules for seedlings and mature plants."
    ],
    "desc": [
      "在触摸屏上将灯具分组，为每个区域设置开关时间和循环任务。通过手机或网页可查看实时和历史数据，监测项目取决于已安装的传感器。",
      "Group lights on the touchscreen and set timers and repeating cycles for each zone. View live and historical readings on a phone or in a browser, depending on the sensors installed."
    ],
    "specs": [
      [
        [
          "现场操作",
          "Local control"
        ],
        [
          "触摸屏分组与状态查看",
          "Touchscreen grouping and status checks"
        ]
      ],
      [
        [
          "照明计划",
          "Lighting schedule"
        ],
        [
          "分区定时与循环控制",
          "Timers and repeating cycles by zone"
        ]
      ],
      [
        [
          "远程监测",
          "Remote monitoring"
        ],
        [
          "手机或网页查看传感器数据",
          "Sensor readings on mobile or web"
        ]
      ],
      [
        [
          "温室选配",
          "Greenhouse option"
        ],
        [
          "另配环境控制柜联动水泵、风机和空调",
          "Separate cabinet for pumps, fans and climate control"
        ]
      ]
    ],
    "ask": [
      "请列出种植区数量、各区灯具数量，以及需要监测的数据或联动的设备。",
      "Please list your zones, the number of lights in each zone, and any readings or equipment you want to monitor or control."
    ],
    "group": "control",
    "images": [
      "controls",
      "cabinet"
    ]
  },
  {
    "id": "racks",
    "name": [
      "多层水培种植架",
      "Multi-tier hydroponic racks"
    ],
    "short": [
      "利用室内垂直空间分层种植水培叶菜",
      "Grow leafy greens on stacked shelves with LED lighting and recirculating nutrients."
    ],
    "desc": [
      "将水培槽分层布置，配合植物灯和循环营养液，在室内种植叶菜。安装前可用三维模型比较灯具间距和高度，查看作物冠层的模拟受光分布。",
      "Stacked growing channels, LED lights and recirculating nutrient solution support indoor leafy green production. Before installation, we can model how fixture spacing and height affect light distribution across the crop canopy."
    ],
    "specs": [
      [
        [
          "种植布局",
          "Layout"
        ],
        [
          "室内多层种植架",
          "Stacked indoor racks"
        ]
      ],
      [
        [
          "适用作物",
          "Crop"
        ],
        [
          "水培叶菜",
          "Hydroponic leafy greens"
        ]
      ],
      [
        [
          "补光方式",
          "Lighting"
        ],
        [
          "分层 LED 补光",
          "LED lighting on each tier"
        ]
      ],
      [
        [
          "供液方式",
          "Nutrient delivery"
        ],
        [
          "营养液循环供给",
          "Recirculating nutrient solution"
        ]
      ],
      [
        [
          "布光设计",
          "Lighting design"
        ],
        [
          "三维建模与冠层光照仿真",
          "3D layout and canopy light simulation"
        ]
      ]
    ],
    "ask": [
      "请提供房间长宽、净高、计划种植的作物和需要保留的设备尺寸。",
      "Please share the room dimensions, clear ceiling height, planned crops and dimensions of any equipment you want to keep."
    ],
    "group": "growing",
    "images": [
      "hydroponics",
      "vertical",
      "model",
      "ppfd"
    ]
  },
  {
    "id": "container",
    "name": [
      "集装箱植物工厂",
      "Hydroponic container farm"
    ],
    "short": [
      "在保温集装箱内集成种植架、补光与灌溉",
      "Combine growing racks, LED lights and irrigation in an insulated container."
    ],
    "desc": [
      "以保温冷藏集装箱为舱体，根据作物和现场水电条件安排种植架、灯具和灌溉设备。种植叶菜时可循环供给营养液，按区域设置光照时长。",
      "We lay out racks, lights and irrigation inside an insulated refrigerated container to suit your crop and available utilities. For leafy greens, the system recirculates nutrient solution and lets you set daily lighting hours by zone."
    ],
    "specs": [
      [
        [
          "舱体",
          "Enclosure"
        ],
        [
          "保温冷藏集装箱",
          "Insulated refrigerated container"
        ]
      ],
      [
        [
          "舱内设备",
          "Equipment"
        ],
        [
          "多层种植架、LED 灯与灌溉系统",
          "Multi-tier racks, LED lights and irrigation"
        ]
      ],
      [
        [
          "叶菜水培",
          "Leafy greens"
        ],
        [
          "营养液循环与分区定时补光",
          "Recirculating nutrients and timed lighting by zone"
        ]
      ],
      [
        [
          "环境监测",
          "Monitoring"
        ],
        [
          "温度、湿度与光照，按传感器配置",
          "Temperature, humidity and light with suitable sensors"
        ]
      ]
    ],
    "ask": [
      "请提供作物品种、目标日产量、安装地点和现场供水供电条件。",
      "Please share your crop, target daily harvest, installation location and available water and power supplies."
    ],
    "group": "growing",
    "images": [
      "container",
      "vertical"
    ]
  },
  {
    "id": "barley",
    "name": [
      "大麦水培牧草系统",
      "Hydroponic barley fodder system"
    ],
    "short": [
      "用多层托盘和定时喷灌分批培育大麦苗",
      "Grow barley fodder in successive batches with stacked trays and timed irrigation."
    ],
    "desc": [
      "在多层托盘中分批播种大麦，配合定时喷灌、通风和温湿度调控培育大麦苗。根据牧场每天的鲜草需求安排各批次的播种和采收时间。",
      "Grow barley sprouts in stacked trays with timed irrigation, ventilation, and temperature and humidity control. Stagger sowing and harvesting to match your farm’s daily demand for fresh fodder."
    ],
    "specs": [
      [
        [
          "种植方式",
          "Growing method"
        ],
        [
          "多层托盘水培",
          "Stacked hydroponic trays"
        ]
      ],
      [
        [
          "灌溉方式",
          "Irrigation"
        ],
        [
          "定时喷灌",
          "Timed spray irrigation"
        ]
      ],
      [
        [
          "环境调节",
          "Climate control"
        ],
        [
          "通风、温度与湿度调节",
          "Ventilation, temperature and humidity control"
        ]
      ],
      [
        [
          "生产安排",
          "Production schedule"
        ],
        [
          "分批播种与采收",
          "Staggered sowing and harvesting"
        ]
      ]
    ],
    "ask": [
      "请说明每天需要的鲜草重量、可用空间、项目所在地和现场水电条件。",
      "Please share your daily fresh fodder requirement by weight, available space, location, and water and power supplies."
    ],
    "group": "growing",
    "images": [
      "barley",
      "container"
    ]
  }
];
const photos = {
  "hydroponics": {
    "title": [
      "多层水培架",
      "Hydroponic racks"
    ],
    "credit": [
      "AI 示意图",
      "AI illustration"
    ]
  },
  "nursery": {
    "title": [
      "实验室育苗",
      "Seedling research"
    ],
    "credit": [
      "AI 示意图",
      "AI illustration"
    ]
  },
  "greenhouse": {
    "title": [
      "温室圆形补光灯",
      "Greenhouse lighting"
    ],
    "credit": [
      "AI 示意图",
      "AI illustration"
    ]
  },
  "linear": {
    "title": [
      "线性植物灯系列外观",
      "Linear grow light detail"
    ],
    "credit": [
      "AI 示意图",
      "AI illustration"
    ]
  },
  "detail": {
    "title": [
      "双排灯珠与端盖",
      "LED rows and end cap"
    ],
    "credit": [
      "AI 示意图",
      "AI illustration"
    ]
  },
  "ppfd": {
    "title": [
      "冠层 PPFD 分布",
      "Canopy PPFD distribution"
    ],
    "credit": [
      "仿真示例",
      "Simulation"
    ]
  },
  "circular": {
    "title": [
      "圆形植物灯外观",
      "Circular grow light"
    ],
    "credit": [
      "AI 示意图",
      "AI illustration"
    ]
  },
  "test": {
    "title": [
      "圆形灯点亮测试",
      "Fixture test"
    ],
    "credit": [
      "工厂视频 · AI 增强",
      "AI-enhanced workshop footage"
    ]
  },
  "array": {
    "title": [
      "圆形灯盘细节",
      "LED array"
    ],
    "credit": [
      "工厂视频 · AI 增强",
      "AI-enhanced workshop footage"
    ]
  },
  "mobile": {
    "title": [
      "手机调光",
      "Mobile controls"
    ],
    "credit": [
      "工厂视频 · AI 增强",
      "AI-enhanced workshop footage"
    ]
  },
  "controls": {
    "title": [
      "控制柜外观",
      "Control cabinet exterior"
    ],
    "credit": [
      "AI 示意图",
      "AI illustration"
    ]
  },
  "cabinet": {
    "title": [
      "植物灯控制柜内部",
      "Lighting control cabinet interior"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "container": {
    "title": [
      "种植舱内部",
      "Container farm interior"
    ],
    "credit": [
      "AI 示意图",
      "AI illustration"
    ]
  },
  "vertical": {
    "title": [
      "多层叶菜水培",
      "Leafy greens on stacked racks"
    ],
    "credit": [
      "AI 示意图",
      "AI illustration"
    ]
  },
  "model": {
    "title": [
      "多层种植架布局",
      "Multi-tier rack layout"
    ],
    "credit": [
      "三维模型",
      "3D model"
    ]
  },
  "barley": {
    "title": [
      "水培大麦牧草",
      "Hydroponic barley fodder"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "assembly": {
    "title": [
      "灯具装配车间",
      "Assembly benches"
    ],
    "credit": [
      "工厂视频 · AI 增强",
      "AI-enhanced workshop footage"
    ]
  },
  "materials": {
    "title": [
      "型材备料区",
      "Materials storage"
    ],
    "credit": [
      "工厂视频 · AI 增强",
      "AI-enhanced workshop footage"
    ]
  }
};
const scenes = [
  {image:'hydroponics', title:[['植物照明与','智慧种植系统'],['Grow lights &','indoor farms']], intro:['从育苗架补光到整舱水培，亦欧提供可调光谱植物灯、分区控制柜和移动种植设备。','From seedling racks to container farms, we build adjustable LED grow lights, lighting controls and hydroponic systems.'],action:['探索产品','Explore products'],filter:'all'},
  {image:'nursery',title:[['育苗补光','分区独立调节'],['Lighting for','seedling racks']],intro:['用 T8 线性植物灯调节白光、红光和蓝光的比例，再按育苗区和成株区分别设置每天的光照时长。','Adjust white, red and blue channels on the T8 lights. Set separate lighting schedules for seedlings and mature plants.'],action:['查看植物灯','View lights'],filter:'lighting'},
  {image:'greenhouse',title:[['温室补光','手机调节光色'],['Lighting for','greenhouses']],intro:['通过手机调节圆形植物灯的亮度与光色。告诉我们作物种类、覆盖面积和安装高度，方便选配灯具。','Control the brightness and colour of circular grow lights from your phone. We can help size your fixtures for the crop and mounting height.'],action:['查看植物灯','View lights'],filter:'lighting'}
];
const langParam=new URLSearchParams(location.search).get('lang');
let lang = langParam==='zh'?0:1, scene=0, application=0, current=null, imgIndex=0;
const t=pair=>pair[lang];
const imgURL=key=> 'images/'+key+'.webp';
const pdfURL=code=> 'catalogues/yiou-'+code+'.pdf';
const byID=key=>products.find(product=>product.id===key);
const caption=key=>[t(photos[key].title),t(photos[key].credit)].filter(Boolean).join(' · ');
const press=(el,flag)=>el.setAttribute('aria-pressed',String(flag));
const menu=$('#menu'), nav=$('#nav'), interest=$('#interest'), product=$('#product'), viewer=$('#viewer');
function setMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}
});
const sections=all('main>section');
const navLinks=all('#nav a');
function track(){
 const id=sections.filter(a=>a.getBoundingClientRect().top<window.innerHeight*.31).pop()?.id||'home';
 navLinks.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
let scheduled=false;
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{track();scheduled=false})}},{passive:true});
function updateScene(){
 const s=scenes[scene], nodes=t(s.title);
 $('.hero h1').replaceChildren(nodes[0],Object.assign(document.createElement('em'),{textContent:nodes[1]}));
 $('.intro').textContent=t(s.intro);
 $('#explore').textContent=t(s.action);
 const pic=$('.scene-img');
 if(pic.getAttribute('src')!==imgURL(s.image))pic.src=imgURL(s.image);pic.alt=caption(s.image);
 $('.credit').textContent=caption(s.image);
 all('.slides button').forEach((button,i)=>press(button,i===scene));
}
all('.slides button').forEach((button,i)=>button.onclick=()=>{scene=i;updateScene()});
function swipe(el,fn){
 let start=null;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{
  if(!start)return;
  const end=e.changedTouches[0],dx=end.screenX-start.screenX,dy=end.screenY-start.screenY;
  if(Math.abs(dx)>54&&Math.abs(dy)<Math.abs(dx)*.5)fn(dx<0?1:-1);
  start=null;
 },{passive:true});
}
swipe($('.hero'),dir=>{scene=(scene+dir+scenes.length)%scenes.length;updateScene()});
function filter(tag){
 all('.filters button').forEach(b=>press(b,b.dataset.filter===tag));
 all('.card').forEach(card=>card.hidden=tag!=='all'&&card.dataset.group!==tag);
}
all('.filters button').forEach(b=>b.onclick=()=>filter(b.dataset.filter));
$('#explore').onclick=()=>filter(scenes[scene].filter);
function picture(button,key,short=false){
 const image=button.querySelector('img'), title=caption(key);
 button.dataset.photo=key;
 if(image.getAttribute('src')!==imgURL(key)&&image.src!==imgURL(key))image.src=imgURL(key);
 image.alt=title;button.querySelector('span').textContent=short?t(photos[key].title):title;
 button.setAttribute('aria-label',t(['放大查看','Enlarge'])+' '+title);
}
function enlarge(key){
 $('#full').src=imgURL(key);$('#full').alt=caption(key);
 $('#viewname').textContent=caption(key);viewer.showModal();
}
all('[data-photo]').forEach(b=>b.onclick=()=>enlarge(b.dataset.photo));
all('dialog').forEach(dialog=>{
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const rect=dialog.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
 });
});
function showProductPhoto(i){
 imgIndex=i;
 picture($('.product-photo'),current.images[i]);
 all('#thumbs button').forEach((b,j)=>press(b,j===i));
}
function openProduct(id){
 current=byID(id);
 $('#product-title').textContent=t(current.name);
 $('#desc').textContent=t(current.desc);$('#ask').textContent=t(current.ask);
 $('#kind').textContent={lighting:'Grow lights',control:'Lighting controls',growing:'Indoor farming'}[current.group];
 $('#spec').replaceChildren(...current.specs.map(pair=>{
   const row=document.createElement('div');
   ['dt','dd'].forEach((el,i)=>row.append(Object.assign(document.createElement(el),{textContent:t(pair[i])})));
   return row;
 }));
 $('#thumbs').replaceChildren(...current.images.map((key,i)=>{
   const b=document.createElement('button'),img=new Image();
   img.src=imgURL(key);img.alt='';b.setAttribute('aria-label',caption(key));b.append(img);b.onclick=()=>showProductPhoto(i);
   return b;
 }));
 $('#thumbs').hidden=current.images.length<2;showProductPhoto(0);
 product.showModal();product.scrollTop=0;
}
all('.card').forEach(b=>b.onclick=()=>openProduct(b.dataset.id));
function stepProduct(dir){
 const n=current.images.length;
 showProductPhoto((imgIndex+dir+n)%n);
}
swipe($('.product-photo'),stepProduct);
product.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepProduct(e.key==='ArrowRight'?1:-1)}
});
$('#select-product').onclick=()=>{
 product.close();interest.value=current.id;makeDraft();
 if(location.hash!=='#contact')location.hash='contact';
 else $('#contact').scrollIntoView();
 interest.focus({preventScroll:true});
};
function showPlan(i){
 application=i;
 all('.scenarios h3 button').forEach((button,j)=>{
  button.setAttribute('aria-expanded',String(j===i));
  document.getElementById(button.getAttribute('aria-controls')).hidden=j!==i;
 });
 picture($('.mainphoto'),['nursery','vertical','barley'][i]);
}
all('.scenarios h3 button').forEach((b,i)=>b.onclick=()=>{
 if(b.getAttribute('aria-expanded')==='true'){
  b.setAttribute('aria-expanded','false');
  document.getElementById(b.getAttribute('aria-controls')).hidden=true;
 }else showPlan(i);
});
function makeDraft(){
 const item=byID(interest.value),name=item?t(item.name):t(['种植项目','a growing project']);
 const qty=$('#quantity').value.trim(), msg=$('#message').value.trim();
 const lines=[t(['周先生，您好！我想咨询'+name+'。','Hello Zhou, I would like to discuss '+name+'.'])];
 if(qty)lines.push(t(['数量或面积','Quantity or area'])+'  '+qty);
 if(msg)lines.push(msg);
 lines.push(t(['谢谢！','Thank you.']));
 const body=encodeURIComponent(lines.join('\n'));
 $('#email').href='mailto:zhoujunzhong981@gmail.com?subject='+encodeURIComponent('Yiou Network | '+name)+'&body='+body;
 $('#whatsapp').href='https://wa.me/8617666060607?text='+body;
}
[interest,$('#quantity'),$('#message')].forEach(field=>field.addEventListener('input',makeDraft));
interest.addEventListener('change',makeDraft);
let timer;
$('#copy').onclick=async()=>{
 const number='+8617666060607';
 let copied=false;
 try{await navigator.clipboard.writeText(number);copied=true}catch{
  const tmp=document.createElement('textarea');tmp.value=number;tmp.style.position='fixed';tmp.style.top='0';
  document.body.append(tmp);tmp.select();try{copied=document.execCommand('copy')}catch{}tmp.remove();$('#copy').focus({preventScroll:true});
 }
 const notice=$('#notice');notice.textContent=copied?t(['微信号码已复制','WeChat number copied']):number;notice.classList.add('on');
 clearTimeout(timer);timer=setTimeout(()=>notice.classList.remove('on'),2600);
};
const trans=all('[data-zh]').map(n=>[n,[n.dataset.zh,n.textContent]]);
const labels=all('[data-zh-label]').map(n=>[n,[n.dataset.zhLabel,n.getAttribute('aria-label')]]);
const hints=all('[data-zh-placeholder]').map(n=>[n,[n.dataset.zhPlaceholder,n.placeholder]]);
const originalTitle=document.title;
const desc=$('meta[name=description]'),originalDesc=desc.content;
function localize(){
 const chosen=interest.value;
 document.documentElement.lang=lang?'en':'zh-CN';
 document.title=t(['亦欧星球 | 植物照明与智慧种植系统',originalTitle]);
 desc.content=t(['亦欧星球提供可调光谱 LED 植物灯、分区控制柜、多层水培架和集装箱种植系统。查看 T8 灯具参数、应用方案并下载中英文产品手册。',originalDesc]);
 trans.forEach(([el,pair])=>el.textContent=t(pair));interest.value=chosen;
 labels.forEach(([el,pair])=>el.setAttribute('aria-label',t(pair)));
 hints.forEach(([el,pair])=>el.placeholder=t(pair));
 $('#language span').textContent=t(['EN','中文']);
 $('#language').setAttribute('aria-label',t(['Switch to English','切换为中文']));
 $('#catalogue').href=pdfURL(lang?'en':'zh');
 $('#catalogue').download=t(['Yiou-产品选型手册.pdf','Yiou-Grow-Lights-and-Indoor-Farms.pdf']);
 all('.gallery button').forEach(button=>picture(button,button.dataset.photo,true));
 all('.card').forEach(b=>b.querySelector('img').alt=caption(b.dataset.image));
 updateScene();showPlan(application);makeDraft();track();
}
$('#language').onclick=()=>{
 lang=1-lang;localize();
 if(location.protocol.startsWith('http')){
  const url=new URL(location.href);url.searchParams.set('lang',lang?'en':'zh');history.replaceState(null,'',url);
 }
};
localize();
})();
