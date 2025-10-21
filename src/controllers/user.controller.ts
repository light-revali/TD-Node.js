// Importation des types Request et Response depuis Express
// Request : représente la requête HTTP reçue
// Response : représente la réponse HTTP envoyée au client
import { Request, Response } from 'express';
import User from "../models/user.model";

/**
 * Contrôleur pour la route GET /users
 * Description : Renvoie un message avec la liste des utilisateurs (simulation)
 * @param req - Objet représentant la requête HTTP (non utilisé ici)
 * @param res - Objet permettant d'envoyer une réponse HTTP
 */
export const getUsers = async (req: Request, res: Response) => {
  const users = await User.findAll();
  res.json({users}); // Envoie une réponse JSON avec un message
};

export const getUserById = async (req: Request, res: Response) => {
  const user = await User.findByPk(req.params.id);
  if(!user) return res.status(404).json({message: "Utilisateur non trouvé"});
  res.json(user);
}

/**
 * Contrôleur pour la route POST /users
 * Description : Ajoute un nouvel utilisateur en récupérant les données du corps de la requête
 * @param req - Objet représentant la requête HTTP contenant les données utilisateur
 * @param res - Objet permettant d'envoyer une réponse HTTP
 */
export const addUser = async (req: Request, res: Response) => {
  const { name, email } = req.body; // Récupération des données envoyées dans le corps de la requête

  if (!name || !email) {
    return res.status(400).json({ message: "Nom et email requis" });
  }

  try {
    const user = await User.create({name, email});
    console.log("Utilisateur ajouté :", user.toJSON());
    res.status(201).json(user);
  } catch(error: any){
    res.status(400).json({message: error.message});
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const {id} = req.params;
  const {name, email} = req.body;
  const user = await User.findByPk(id);
  if (!user) return res.status(404).json({message : "Utilisateur non trouvé"});

  await user.update({name, email});
  res.json({message: "Utilisateur mis à jour", user});
};

export const deleteUser = async (req: Request, res: Response) => {
  const {id} = req.params;
  const user = await User.findByPk(id);
  if (!user) return res.status(404).json({message : "Utilisateur non trouvé"});

  await user.destroy();
  res.json({message: "Utilisateur supprimé"});
}