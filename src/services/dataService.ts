import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  getDocs, 
  addDoc, 
  serverTimestamp,
  doc,
  setDoc,
  getDoc,
  limit
} from 'firebase/firestore';
import { db } from '../firebase';
import { ServiceItem, ToolItem } from '../types';
import { DAILY_TOOLS, DOCUMENT_TOOLS, GOVT_SERVICES, CERTIFICATES, SCHEMES, FORMS } from '../data';

export type ContentType = 'scheme' | 'form' | 'tool' | 'service' | 'certificate';

export interface DynamicContent {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  type: ContentType;
  link?: string;
  path?: string;
  requirements?: string[];
  benefits?: string[];
  eligibility?: string;
  steps?: string[];
  updatedAt?: any;
}

const CONTENT_COLLECTION = 'content';

/**
 * Seeds the Firestore 'content' collection with initial data from data.ts
 * if it's empty. This should be called by an admin or during initial setup.
 */
export const seedInitialData = async () => {
  try {
    console.log('Syncing content from data.ts...');

    const allData: any[] = [
      ...DAILY_TOOLS.map(t => ({ ...t, type: 'tool' as ContentType })),
      ...DOCUMENT_TOOLS.map(t => ({ ...t, type: 'tool' as ContentType })),
      ...GOVT_SERVICES.map(s => ({ ...s, type: 'service' as ContentType })),
      ...CERTIFICATES.map(s => ({ ...s, type: 'certificate' as ContentType })),
      ...SCHEMES.map(s => ({ ...s, type: 'scheme' as ContentType })),
      ...FORMS.map(f => ({ ...f, type: 'form' as ContentType })),
    ];

    for (const item of allData) {
      // Use setDoc with item.id as the document ID to overwrite
      await setDoc(doc(db, CONTENT_COLLECTION, item.id), {
        ...item,
        updatedAt: serverTimestamp()
      });
    }
    console.log('Syncing completed successfully.');
  } catch (error) {
    console.error('Error syncing data:', error);
  }
};

/**
 * Checks if content exists and seeds if empty.
 */
export const checkAndSeed = async () => {
  try {
    const q = query(collection(db, CONTENT_COLLECTION), limit(1));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      console.log('Content collection is empty. Seeding initial data...');
      await seedInitialData();
    }
  } catch (error) {
    console.error('Error checking/seeding data:', error);
  }
};

/**
 * Fetches content by type and listens for real-time updates.
 */
export const useContent = (type: ContentType, callback: (data: DynamicContent[]) => void) => {
  const q = query(collection(db, CONTENT_COLLECTION), where('type', '==', type));
  
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id
    })) as DynamicContent[];
    callback(data);
  }, (error) => {
    console.error(`Error fetching ${type}:`, error);
  });
};

/**
 * Fetches all content for search or global lists.
 */
export const useAllContent = (callback: (data: DynamicContent[]) => void) => {
  return onSnapshot(collection(db, CONTENT_COLLECTION), (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      ...doc.data(),
      id: doc.id
    })) as DynamicContent[];
    callback(data);
  });
};

/**
 * Adds a new content item.
 */
export const addContent = async (item: Omit<DynamicContent, 'id'>) => {
  const docRef = await addDoc(collection(db, CONTENT_COLLECTION), {
    ...item,
    updatedAt: serverTimestamp()
  });
  return docRef.id;
};

/**
 * Updates an existing content item.
 */
export const updateContent = async (id: string, item: Partial<DynamicContent>) => {
  await setDoc(doc(db, CONTENT_COLLECTION, id), {
    ...item,
    updatedAt: serverTimestamp()
  }, { merge: true });
};

/**
 * Deletes a content item.
 */
export const deleteContent = async (id: string) => {
  const { deleteDoc } = await import('firebase/firestore');
  await deleteDoc(doc(db, CONTENT_COLLECTION, id));
};
