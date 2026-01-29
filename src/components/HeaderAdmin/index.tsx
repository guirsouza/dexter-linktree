'use client';
import { BiLogOut } from 'react-icons/bi';
import { auth } from '../../services/firebaseConnection';
import { signOut } from 'firebase/auth';
import Link from 'next/link';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

export function HeaderAdmin() {
  const router = useRouter();

  async function handleLogout() {
    await signOut(auth);
    Cookies.remove('token');
    router.replace('/');
  }

  return (
    <header className='w-full'>
      <nav className='w-full bg-white h-12 flex items-center justify-between rounded-md'>
        <div className='w-full flex justify-center items-center gap-1 font-medium'>
          <Link className='px-2 py-2' href='/'>
            Home
          </Link>
          <Link className='px-2 py-2' href='/admin'>
            Links
          </Link>
          <Link className='px-2 py-2' href='/admin/social-media'>
            Redes sociais
          </Link>
        </div>

        <button onClick={handleLogout}>
          <BiLogOut size={28} color='#db2629' />
        </button>
      </nav>
    </header>
  );
}
