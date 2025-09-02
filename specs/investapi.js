import http from 'k6/http';
import { check } from 'k6';
import { sleep } from 'k6';

export const options = {
  vus: 1,
  duration: '1s',
};


export default function () {
  const url = 'https://kraken-stage.tapinvest.in/v2/deals/1439/invest';

  const payload = JSON.stringify({
    investedAmount: 1,
    mode: 'WALLET',
    financeType: 'INVOICE_DISCOUNTING',
  });

  const headers = {
    'authority': 'kraken-stage.tapinvest.in',
    'accept': 'application/json, text/plain, */*',
    'accept-language': 'en-US,en;q=0.9',
    'authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Im5pa2hpbC5rdW1hckBsZWFmcm91bmQuY29tIiwic3ViIjo5Njg4LCJpc0tZQ1ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6Ik5JS0hJTCBLVU1BUiIsInR5cGUiOiJJTlRFUk5BTF9BRE1JTiIsImFzc2lnbmVkQ29tbXVuaWNhdGlvbkxpbmsiOm51bGwsImlhdCI6MTY5NzEwMzg4MTE2NywiZXhwIjoxNzI4NjM5ODgxMTY3fQ.Pz2mzv1KzLoorJZPKoA_LCH9To0VAEOmuAYqHSENhT8',
    'content-type': 'application/json',
    'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'x-platform-request': 'web',
  };

  const res = http.post(url, payload, { headers });

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response body is not empty': (r) => r.body.length > 0,
  });

  if (res.status !== 200) {
    console.error(`Request failed with status ${res.status}: ${res.body}`);
  } else {
    const responseBody = JSON.parse(res.body);
    console.log('Response Body:', responseBody.investmentId);
    contract(responseBody.investmentId)
  }
}

export function contract(investid){

    const url = `https://kraken-stage.tapinvest.in/v2/investments/${investid}/investor-contract`;
  
    const headers = {
      'authority': 'kraken-stage.tapinvest.in',
      'accept': 'application/json, text/plain, */*',
      'accept-language': 'en-US,en;q=0.9',
      'content-type': 'application/json',
      'authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Im5pa2hpbC5rdW1hckBsZWFmcm91bmQuY29tIiwic3ViIjo5Njg4LCJpc0tZQ1ZlcmlmaWVkIjpmYWxzZSwibmFtZSI6Ik5JS0hJTCBLVU1BUiIsInR5cGUiOiJJTlRFUk5BTF9BRE1JTiIsImFzc2lnbmVkQ29tbXVuaWNhdGlvbkxpbmsiOm51bGwsImlhdCI6MTY5NzEwMzg4MTE2NywiZXhwIjoxNzI4NjM5ODgxMTY3fQ.Pz2mzv1KzLoorJZPKoA_LCH9To0VAEOmuAYqHSENhT8'
    };
  
    const res = http.get(url, { headers });
  
    check(res, {
      'status is 200': (r) => r.status === 200,
      'response body is not empty': (r) => r.body.length > 0,
    });
  
    if (res.status !== 200) {
      console.error(`Request failed with status ${res.status}: ${res.body}`);
    }
  
}