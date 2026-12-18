import { signOut } from '@/app/actions/auth';
export default function LogoutButton() { return <form action={signOut}><button className="button button-ghost" type="submit">Sair</button></form>; }
