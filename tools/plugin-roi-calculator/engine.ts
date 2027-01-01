import type {ROI} from '../../core/contracts/v1';
export function calculateROI(v:ROI){
 if(Object.values(v).some(n=>!Number.isFinite(n)||n<0||n>100000)||v.adoption>100)throw new Error('Use nonnegative finite values and adoption from 0 to 100%.');
 const runs=v.monthlyRuns*v.adoption/100;
 const hours=runs*(v.manualMinutes-v.automatedMinutes)/60;
 const gross=hours*v.hourlyValue;
 const net=gross-v.monthlyCost;
 const year=12*net-v.buildCost;
 const firstYearCost=v.buildCost+12*v.monthlyCost;
 return {runs,hours,gross,net,year,payback:net>0?v.buildCost/net:null,roi:firstYearCost>0?year/firstYearCost*100:null};
}
const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:2});
export function roiReport(v:ROI){const r=calculateROI(v);return '# Plugin ROI estimate\n\nIllustrative estimates using your assumptions; time value is not guaranteed cash savings.\n\n'+[
 ['Monthly adopted runs',fmt(r.runs)],['Monthly hours saved (negative means extra time)',fmt(r.hours)],['Monthly gross time value','$'+fmt(r.gross)],['Monthly net value','$'+fmt(r.net)],['First-year net value after setup','$'+fmt(r.year)],['Payback',r.payback===null?'No positive monthly net value':fmt(r.payback)+' months'],['First-year ROI',r.roi===null?'Undefined (zero cost)':fmt(r.roi)+'%']].map(([k,x])=>'- '+k+': '+x).join('\n')+'\n\n## Adoption scenarios\n'+[25,50,75,100].map(adoption=>'- '+adoption+'% adoption: $'+fmt(calculateROI({...v,adoption}).net)+' monthly net value').join('\n');}
