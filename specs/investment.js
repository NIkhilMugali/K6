import http from 'k6/http';
import { sleep } from 'k6';
import {check} from 'k6';

export const options={
  //executor: 'constant-vus',
  vus: 2,
  //iterations : 1,
  duration: '1s',
}

export default function () {
    const url = 'https://wallet-dev.leafround.com/castler/investment';
    
      const payload = JSON.stringify({
        companyId : '1002',
        userId : '1313',
        amountToTransfer : '1000.00',
        remarks : 'Investment',
    });
  
    const params = {
        headers: {
            'Content-Type' : 'application/json',
        },
    }
    const res = http.post(url,payload,params);
    check(res, {
        'is status 200': (r) => r.status === 200,
    });
    //sleep(0.5);
  }