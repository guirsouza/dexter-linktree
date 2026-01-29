'use client';
import Input from '@/components/Input';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { auth } from '@/services/firebaseConnection';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

export default function LoginPage() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (email === '' || password === '') {
      alert('Email e Senha devem ser preenchidos.');
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then(async userCredential => {
        console.log('Logado com Sucesso.');

        const user = userCredential.user;
        const token = await user.getIdToken();
        Cookies.set('token', token, { expires: 1, path: '/' });

        router.replace('/admin');
      })
      .catch(error => {
        console.log('error');
        console.log(error);
      });
  }

  return (
    <div className='flex flex-col w-full py-4 items-center justify-center'>
      <Link href='/'>
        <h1 className='mt-11 text-white mb-7 font-bold text-5xl'>
          Dev
          <span className='bg-linear-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent'>
            Link
          </span>
        </h1>
      </Link>

      <form
        onSubmit={handleSubmit}
        className='w-full max-w-xl flex flex-col px-2'
      >
        <Input
          placeholder='Digite o seu email...'
          type='email'
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <Input
          placeholder='*********'
          type='password'
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button
          type='submit'
          className='h-9 bg-blue-600 rounded border-0 text-lg font-medium text-white'
        >
          Acessar
        </button>
      </form>
    </div>
  );
}
