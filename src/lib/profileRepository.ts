import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Profile, ProfileInput } from '../types/profile'

const collectionName = 'profiles'

const assertDb = () => {
  if (!db) {
    throw new Error('Firebase configuration is missing.')
  }

  return db
}

export const listProfiles = async (): Promise<Profile[]> => {
  const database = assertDb()
  const snapshot = await getDocs(
    query(collection(database, collectionName), orderBy('createdAt', 'desc')),
  )

  return snapshot.docs.map((profileDoc) => {
    const data = profileDoc.data()

    return {
      id: profileDoc.id,
      name: String(data.name ?? ''),
      age: Number(data.age ?? 0),
      gender: data.gender ?? '未回答',
      bio: String(data.bio ?? ''),
    } satisfies Profile
  })
}

export const createProfile = async (profile: ProfileInput) => {
  const database = assertDb()

  await addDoc(collection(database, collectionName), {
    ...profile,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export const updateProfile = async (id: string, profile: ProfileInput) => {
  const database = assertDb()

  await updateDoc(doc(database, collectionName, id), {
    ...profile,
    updatedAt: serverTimestamp(),
  })
}

export const deleteProfile = async (id: string) => {
  const database = assertDb()

  await deleteDoc(doc(database, collectionName, id))
}
