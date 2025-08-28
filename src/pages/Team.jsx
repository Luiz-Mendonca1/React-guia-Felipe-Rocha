import React from "react";
import { useParams } from "react-router";

export default function Team() {
  let params = useParams();
  // params.teamId
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-4">Picolo - O Guerreiro Namekuseijin</h1>
      <img
        src="https://static.wikia.nocookie.net/dragonball/images/7/7e/Piccolo_Dragon_Ball_Super.png"
        alt="Picolo"
        className="w-64 h-64 object-contain mb-6 rounded-lg shadow-lg"
      />
      <p className="text-lg max-w-xl text-center mb-4">
        Picolo é um dos personagens mais icônicos de Dragon Ball. Inicialmente um rival de Goku, ele se tornou um dos maiores aliados dos Guerreiros Z.
        Sua sabedoria, força e capacidade de regeneração fazem dele um guerreiro formidável. Picolo também é conhecido por seu papel de mentor para Gohan,
        mostrando seu lado protetor e paternal.
      </p>
      <ul className="list-disc text-left max-w-md mb-6">
        <li>Raça: Namekuseijin</li>
        <li>Habilidades: Makankosappo, Regeneração, Fusão</li>
        <li>Mentor de Gohan</li>
        <li>Participou de todas as grandes batalhas em Dragon Ball Z e Super</li>
      </ul>
      <blockquote className="italic border-l-4 border-green-400 pl-4 mb-6">
        "A verdadeira força vem do coração." — Picolo
      </blockquote>
      <a
        href="https://dragonball.fandom.com/wiki/Piccolo"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-700 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
      >
        Saiba mais sobre Picolo
      </a>
    </div>
  );
}
