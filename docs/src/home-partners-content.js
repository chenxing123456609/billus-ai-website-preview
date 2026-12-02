// Display names come from the user's list on 2026-11-27 and SF addition on 11-28.
// Sources and original wording are retained in references/assets/.
// Show original horizontal artwork and user-requested raster recompositions.
const asset=name=>'/billus-ai-website-preview/assets/partners/'+name+'.webp';
const horizontalLogoIds=new Set(['sensetime','sf-express','huayi','jzfz','huasen','taichuang','beamy','inol','mosen']);
const recomposedLogos={
 grandland:{width:403,height:120},
 junzhao:{width:414,height:112},
 ybd:{width:520,height:104},
 rongor:{width:286,height:112},
 scad:{width:627,height:114,cardWidth:320,logoWidth:276},
 xinlixin:{width:371,height:125},
};
export const homePartners=[
 {id:'sensetime',name:'商汤科技',nameEn:'SenseTime',src:asset('sensetime'),width:552,height:156},
 {id:'sf-express',name:'顺丰速运',nameEn:'SF Express',src:asset('sf-express'),width:625,height:238},
 {id:'huayi',name:'香港华艺设计顾问（深圳）有限公司',nameEn:'HUAYI Design',src:asset('huayi'),width:190,height:43},
 {id:'hart',name:'深圳哈特国际设计有限公司',nameEn:'HART International Design'},
 {id:'grandland',name:'广田集团设计院',nameEn:'Grandland Design Institute',src:asset('grandland'),width:410,height:400},
 {id:'junzhao',name:'君兆建设控股集团有限公司',nameEn:'Junzhao Construction Holdings',src:asset('junzhao'),width:240,height:201,hidden:true},
 {id:'jzfz',name:'基准方中（集团）建筑院',nameEn:'JZFZ Architectural Design',src:asset('jzfz'),width:114,height:24},
 {id:'tongjiren',name:'同济人建筑设计院',nameEn:'Tongji Architects Shenzhen',src:asset('tongjiren'),width:402,height:400},
 {id:'huasen',name:'中建科华森建筑院',nameEn:'Huasen Architects',src:asset('huasen'),width:236,height:79},
 {id:'ybd',name:'杨邦胜设计集团',nameEn:'YANG Design Group',src:asset('ybd'),width:682,height:400},
 {id:'rongor',name:'深圳市朗联室内设计',nameEn:'RONGOR Design',src:asset('rongor'),width:109,height:184},
 {id:'tcp',name:'TCP DESIGN 一本创意事务所',nameEn:'TCP DESIGN'},
 {id:'jla',name:'广州JLA设计集团',nameEn:'JLa Design Group',src:asset('jla'),width:57,height:57},
 {id:'scad',name:'四川省建筑设计研究院有限公司深圳分公司',nameEn:'Sichuan Provincial Architectural Design and Research Institute, Shenzhen',src:asset('scad'),width:356,height:358,hidden:true},
 {id:'liki',name:'歌尔西亚门窗系统',nameEn:'Liki Window Systems',src:asset('liki'),width:170,height:167},
 {id:'taichuang',name:'泰创智能',nameEn:'Tantron Smart Technology',src:asset('taichuang'),width:299,height:60},
 {id:'beamy',name:'深圳必美地板',nameEn:'BEAMY Flooring',src:asset('beamy'),width:210,height:50},
 {id:'inol',name:'依诺瓷砖',nameEn:'INOL Ceramics',src:asset('inol'),width:283,height:45},
 {id:'xinlixin',name:'新丽新水磨石',nameEn:'Xinlixin Terrazzo',src:asset('xinlixin'),width:375,height:382},
 {id:'mosen',name:'穆森智能办公家具',nameEn:'MOSEN Office Furniture',src:asset('mosen'),width:136,height:30},
].map(partner=>{
 const recomposed=recomposedLogos[partner.id];
 return{
  ...partner,
  ...(recomposed?{originalSrc:partner.src,src:asset('horizontal/'+partner.id),...recomposed,logoTreatment:'recomposed'}:{}),
  logoStatus:horizontalLogoIds.has(partner.id)||recomposed?'ready':partner.src?'needs-horizontal':'missing',
 };
});

export const homePartnerLogoGaps=homePartners.filter(partner=>partner.logoStatus!=='ready');
