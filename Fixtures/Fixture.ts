import {test as BaseTest} from '@playwright/test';
import { Login } from '../POM/Login';
import { Signup} from '../POM/Signup'

type fixture1 = {
    loginpage: Login;
    signuppage: Signup;
}


export const test = BaseTest.extend<fixture1>({

loginpage: async({page},use)=>{
const login = new Login(page);
await use(login);
},
signuppage: async({page},use)=>{
    const signup = new Signup(page);
    await use(signup);
}

})

export {expect} from '@playwright/test';


