import FinanceApp from './finance-app';
import {getChatGPTUser,chatGPTSignInPath} from './chatgpt-auth';
export const dynamic='force-dynamic';
export default async function Page(){const user=await getChatGPTUser();return <FinanceApp signedIn={!!user} signInUrl={chatGPTSignInPath('/')} />;}
