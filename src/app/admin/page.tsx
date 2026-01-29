'use client';
import { FormEvent, useEffect, useState } from 'react';
import { HeaderAdmin } from '@/components/HeaderAdmin';
import Input from '@/components/Input';
import UrlLink from '@/components/UrlLink';
import { db } from '../../services/firebaseConnection';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore';
import { FiTrash } from 'react-icons/fi';

export interface LinkProps {
  id: string;
  name: string;
  url: string;
  bg: string;
  color: string;
}

export default function Admin() {
  const [nameInput, setNameInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [textColorInput, setTextColorInput] = useState('#f1f1f1');
  const [backgroundColorInput, setBackgroundColorInput] = useState('#121212');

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

  function handleRegister(e: FormEvent) {
    e.preventDefault();

    if (nameInput === '' || urlInput === '') {
      alert('Preencha todos os campos');
      return;
    }

    addDoc(collection(db, 'links'), {
      name: nameInput,
      url: urlInput,
      bg: backgroundColorInput,
      color: textColorInput,
      created: new Date(),
    })
      .then(() => {
        setNameInput('');
        setUrlInput('');
        console.log('CADASTRADO COM SUCESSO!');
      })
      .catch(error => {
        console.log('ERRO AO CADSATRAR NO BANCO' + error);
      });
  }

  async function handleDeleteLink(id: string) {
    const docRef = doc(db, 'links', id);
    await deleteDoc(docRef);
  }

  return (
    <div className='flex items-center justify-center flex-col min-h-screen pb-7 px-2'>
      <HeaderAdmin />

      <form
        className='flex flex-col mt-3 mb-3 w-full max-w-xl'
        onSubmit={handleRegister}
      >
        <label className='text-white font-medium mt-2 mb-2'>Nome do Link</label>
        <Input
          placeholder='Digite o nome do link...'
          value={nameInput}
          onChange={e => setNameInput(e.target.value)}
        />

        <label className='text-white font-medium mt-2 mb-2'>Url do Link</label>
        <Input
          type='url'
          placeholder='Digite a url...'
          value={urlInput}
          onChange={e => setUrlInput(e.target.value)}
        />

        <section className='flex my-4 gap-5'>
          <div className='flex gap-2'>
            <label className='text-white font-medium mt-2 mb-2'>
              Cor do link
            </label>
            <input
              type='color'
              value={textColorInput}
              onChange={e => setTextColorInput(e.target.value)}
            />
          </div>

          <div className='flex gap-2'>
            <label className='text-white font-medium mt-2 mb-2'>
              Fundo do link
            </label>
            <input
              type='color'
              value={backgroundColorInput}
              onChange={e => setBackgroundColorInput(e.target.value)}
            />
          </div>
        </section>

        {nameInput && (
          <div className='flex items-center justify-start flex-col mb-7 py-4 border-gray-100/25 border rounded-md'>
            <label className='text-white font-medium mt-2 mb-3'>
              Veja como está ficando:
            </label>

            <UrlLink
              value={nameInput}
              href='#'
              backgroundColor={backgroundColorInput}
              textColor={textColorInput}
            />
          </div>
        )}

        <button
          type='submit'
          className='mb-7 mt-3 bg-blue-600 h-9 text-white rounded-md font-bold'
        >
          Cadastrar
        </button>
      </form>

      <h2 className='text-white rounded-md font-bold text-3xl text-center mb-7'>
        Meus Links
      </h2>

      {links.map(link => (
        <article
          key={link.id}
          className='flex items-center justify-between w-11/12 max-w-xl rounded py-3 px-2 mb-2 select-none'
          style={{ backgroundColor: link.bg, color: link.color }}
        >
          <p className='flex justify-start'>{link.name}</p>
          <div>
            <button
              className='border border-dashed p-1 rounded bg-neutral-900 py-4 flex justify-end'
              onClick={() => handleDeleteLink(link.id)}
            >
              <FiTrash size={18} color='#FFF' />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
