// Save "de fim de jogo" para medir o 3D: todas as ilhas, colmeias, flores, árvores, enfeites e ajudantes
module.exports=function(now,fl='margarida'){
  const land={apiario:1,jardim:1,campo:1,pomar:1,prado:1,meliponario:1,frutas:1,praca:1,mata:1,arco:1,real:1,castelo:1};for(const k in land)land[k]=true;
  const types=['madeira','nativa','mandacaia','colorida','urucu','mirim','mamangava','orqbox','real'];
  const hives=[{s:-1,type:'madeira',honey:3,lv:2}];for(let s=0;s<22;s++)hives.push({s,type:s>=6&&s<10?['nativa','mandacaia','urucu','mirim'][s-6]:types[s%types.length],honey:s%5,lv:s%4});
  const FLK=['margarida','girassol','lavanda','maracuja'],GR={margarida:15,girassol:25,lavanda:35,maracuja:50};
  const plots=Array(33).fill(null).map((_,i)=>{const t=FLK[i%FLK.length];return {t,at:now-(GR[t]+5)*6000,v:0}});
  const TRK=['laranjeira','macieira','limoeiro','mangueira','jabuticabeira'];
  const trees=Array(11).fill(null).map((_,i)=>({t:TRK[i%TRK.length],at:now-36000e3,cyc:now-(i%3)*60e3}));
  return {lang:'pt',coins:50000,jars:30,seeds:{},plots,trees,hives,land,unl:['margarida','madeira','girassol','laranjeira','lavanda','macieira','nativa','colorida','mandacaia','land_apiario','land_jardim'],
   xp:60000,look:{char:'humano',skin:0,hair:0,hat:'veu',suit:'apic_branco',gloves:'couro',acc:'nenhum'},owned:['veu','apic_branco','couro','nenhum','humano','nenhuma'],
   main:{i:40,p:0},daily:{key:'',list:[],b:false},weekly:{key:'',list:[],b:false},jt:{eu:10,jatai:5,mandacaia:5,urucu:5,mirim:5},
   deco:['banco','casinha','balanco','postes','arco','estatua','casaArv','lago','torre','trofeu','castelo','roda','farol','chafariz','moinho','balao','arcoiris'],
   big:null,trophy:9,mv:2,sv:3,seen:now-1000,helpers:{geral:1,jardineiro:1,apicultor:1,vendedor:1,fruteiro:1},hpd:{},cust1:1,fast:false};
};
