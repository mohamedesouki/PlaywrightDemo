const {test,expect,request} = require('@playwright/test');
const requestBody = {"paymentDate":"2025-04-26T01:30:00.000Z"}

/* test.beforeAll( async () => {

    const apiContext = await request.newContext();
    const payResponse= await apiContext.put('https://masar-qa.haj.gov.sa/individuals/eh/voucher/v2/2259063',
        
         {
            headers : {
            'Secret-Key' : '6211974e-b27c-44b6-9604-c15ae0b59dab'
        },
        data : requestBody
        }
)

  const responseBody = await payResponse.json();
    console.log(responseBody);

    expect.soft(payResponse.ok()).toBeTruthy();
    
}); */

const loginPayload = {
    userEmail: "mohamedshanab205@gmail.com",
    userPassword: "IamKing@000"
};
test.beforeAll(async () => {

    const apiContext = await request.newContext();
    const loginResponse= await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data : loginPayload
        }
    );
    
    expect.soft(loginResponse.ok()).toBeTruthy();
    const loginResponseBody = await loginResponse.json();
    const token = loginResponseBody.token;
    console.log(token);
    //console.log(loginResponseBody);
    
});

test('API test', () => {
    console.log('API test');
});





/* test('API test', async ({request}) => {
    request = await request.newContext();
    const response = await request.put('https://masar-qa.haj.gov.sa/individuals/eh/voucher/v2/2259063');
    const responseBody = await response.json();
    console.log(responseBody);
}); */

