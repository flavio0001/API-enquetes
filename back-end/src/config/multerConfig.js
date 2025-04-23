import multer from 'multer';
import path from 'path';
import { AppError } from '../utils/errors/AppError.js';
import fs from 'fs';

// Verifica se o diretório de upload existe, se não, cria
const uploadDir = path.resolve('public/uploads/profile');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configuração de armazenamento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Cria um nome de arquivo único usando timestamp e ID do usuário
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const userId = req.user?.id || 'unknown';
    const extension = path.extname(file.originalname).toLowerCase();
    cb(null, `user-${userId}-${uniqueSuffix}${extension}`);
  }
});

// Filtro para permitir apenas imagens
const fileFilter = (req, file, cb) => {
  const allowedMimes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif'
  ];

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new AppError('Formato de arquivo inválido. Apenas imagens JPEG, PNG e GIF são permitidas.', 400), false);
  }
};

// Exporta instância configurada do multer
export const uploadConfig = {
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // limite de 5MB
  }
};

export const upload = multer(uploadConfig);

// Middleware para upload de imagem de perfil
export const uploadProfileImage = upload.single('profileImage');