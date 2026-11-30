import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { GameState, InvestigatorProfile, PlayerMetaState } from '../types/game';

/**
 * Recursively strips undefined values from objects/arrays because Firestore
 * rejects fields explicitly set to undefined.
 */
function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

export async function saveCloudUserProfile(profile: InvestigatorProfile): Promise<void> {
  if (!profile.uid) return;
  const path = `users/${profile.uid}`;
  try {
    await setDoc(
      doc(db, 'users', profile.uid),
      stripUndefined({
        uid: profile.uid,
        name: profile.name,
        email: profile.email,
        signedInAt: profile.signedInAt,
        updatedAt: serverTimestamp(),
      }),
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadCloudPlayerMeta(uid: string): Promise<PlayerMetaState | null> {
  const path = `users/${uid}/meta/player`;
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'meta', 'player'));
    if (!snap.exists()) return null;
    const data = snap.data() as PlayerMetaState;
    return {
      playerKey: data.playerKey || `fb_${uid}`,
      activeCaseId: data.activeCaseId || 'case_001',
      tutorialByCase: data.tutorialByCase || {},
      completedCases: data.completedCases || {},
      unlockedAchievementIds: Array.isArray(data.unlockedAchievementIds)
        ? data.unlockedAchievementIds
        : [],
      seenHints: Array.isArray(data.seenHints) ? data.seenHints : [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCloudPlayerMeta(
  uid: string,
  meta: PlayerMetaState
): Promise<void> {
  const path = `users/${uid}/meta/player`;
  try {
    await setDoc(
      doc(db, 'users', uid, 'meta', 'player'),
      stripUndefined({
        ...meta,
        updatedAt: serverTimestamp(),
      }),
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadCloudCaseState(
  uid: string,
  caseId: string
): Promise<GameState | null> {
  const path = `users/${uid}/cases/${caseId}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'cases', caseId));
    if (!snap.exists()) return null;
    const data = snap.data() as GameState;
    if (!data || !data.suspects || !data.evidence) return null;
    return { ...data, caseId: data.caseId || caseId };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function loadAllCloudCaseStates(
  uid: string
): Promise<Record<string, GameState>> {
  const path = `users/${uid}/cases`;
  try {
    const snap = await getDocs(collection(db, 'users', uid, 'cases'));
    const out: Record<string, GameState> = {};
    snap.forEach((docSnap) => {
      const data = docSnap.data() as GameState;
      if (data && data.suspects && data.evidence) {
        const cid = data.caseId || docSnap.id;
        out[cid] = { ...data, caseId: cid };
      }
    });
    return out;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudCaseState(uid: string, state: GameState): Promise<void> {
  const caseId = state.caseId || 'case_001';
  const path = `users/${uid}/cases/${caseId}`;
  try {
    await setDoc(
      doc(db, 'users', uid, 'cases', caseId),
      stripUndefined({
        ...state,
        caseId,
        hasStarted: false,
        updatedAt: serverTimestamp(),
      })
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCloudCaseState(uid: string, caseId: string): Promise<void> {
  const path = `users/${uid}/cases/${caseId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'cases', caseId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
