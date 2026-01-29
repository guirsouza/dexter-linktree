'use client';
import { Social } from '@/components/Social';
import UrlLink from '@/components/UrlLink';
import { useEffect, useState } from 'react';
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import { LinkProps } from './admin/page';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '@/services/firebaseConnection';

export default function Home() {
  const [links, setLinks] = useState<LinkProps[]>([]);

  useEffect(() => {
    const linksRef = collection(db, 'links');
    const queryRef = query(linksRef, orderBy('created', 'asc'));

    const unsub = onSnapshot(queryRef, snapshot => {
      const lista = [] as LinkProps[];

      snapshot.forEach(doc => {
        lista.push({
          id: doc.id,
          name: doc.data().name,
          url: doc.data().url,
          bg: doc.data().bg,
          color: doc.data().color,
        });
      });

      setLinks(lista);
    });

    return () => {
      unsub();
    };
  }, []);
  return (
    <div className='flex flex-col w-full py-4 items-center justify-center'>
      <h1 className='md:text-4xl  text-3xl font-bold text-white mt-20'>
        Sujeito Programador
      </h1>
      <span className='text-gray-50 mb-5 mt-3'>Veja meus links 👇</span>

      <main className='flex flex-col w-11/12 max-w-xl text-center'>
        {links.map(link => (
          <UrlLink
            key={link.id}
            value={link.name}
            href={link.url}
            backgroundColor={link.bg}
            textColor={link.color}
          />
        ))}

        <footer className='flex justify-center gap-3 my-4'>
          <Social url='https://facebook.com/sujeitoprogramador'>
            <FaFacebook size={35} color='#FFF' />
          </Social>

          <Social url='https://facebook.com/sujeitoprogramador'>
            <FaYoutube size={35} color='#FFF' />
          </Social>

          <Social url='https://instagram.com/sujeitoprogramador'>
            <FaInstagram size={35} color='#FFF' />
          </Social>
        </footer>
      </main>
    </div>
  );
}
