import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-100 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-700">
            &copy; {currentYear} Sistema de Enquetes. Todos os direitos reservados.
          </p>
          <div className="mt-4 md:mt-0">
            <ul className="flex space-x-4">
              <li>
                <Link to="/termos" className="text-gray-600 hover:text-blue-600">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link to="/privacidade" className="text-gray-600 hover:text-blue-600">
                  Privacidade
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-gray-600 hover:text-blue-600">
                  Contato
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}