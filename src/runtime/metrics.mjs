const bounds=[50,100,250,500,1000,2500,5000,10000,30000,60000];
export function createMetrics(){
 const statuses=new Map(), buckets=bounds.map(()=>0);let count=0,sum=0;
 return {observe(status,ms){const key=String(Math.floor(status/100))+'xx';statuses.set(key,(statuses.get(key)||0)+1);count++;sum+=ms;bounds.forEach((b,i)=>{if(ms<=b)buckets[i]++})},
 render(){return ['# TYPE talkfrei_http_requests_total counter',...Array.from(statuses,([k,v])=>'talkfrei_http_requests_total{status_class="'+k+'"} '+v),'# TYPE talkfrei_http_duration_ms histogram',...bounds.map((b,i)=>'talkfrei_http_duration_ms_bucket{le="'+b+'"} '+buckets[i]),'talkfrei_http_duration_ms_bucket{le="+Inf"} '+count,'talkfrei_http_duration_ms_count '+count,'talkfrei_http_duration_ms_sum '+sum].join('\n')+'\n'}};
}
