import http from 'k6/http';
import { sleep } from 'k6';

import {check} from 'k6';

export const options={
  executor: 'constant-vus',
  vus: 500,
  //iterations : 1,
  duration: '5s',
}

export default function () {
  http.get('https://leafround.com/api/deals',{
    headers: {
    'x-platform-request': 'web',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFzaHdhbmkuYXJ5YUBsZWFmcm91bmQuY29tIiwic3ViIjo3MCwiaXNLWUNWZXJpZmllZCI6dHJ1ZSwibmFtZSI6IkFzaHdhbmkiLCJ0eXBlIjoiSU5URVJOQUxfUkVBREVSIiwiYXNzaWduZWRDb21tdW5pY2F0aW9uTGluayI6bnVsbCwiaWF0IjoxNjg5MDcyMjc2LCJleHAiOjE2ODkxMTU0NzZ9.iB1mEuGe52PmhcHr97c_E7JcLMEd0eNP3j0YO3XyD4U'
    }
  });
  //sleep(0.5);
}
