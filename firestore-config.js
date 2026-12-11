// ==========================================
// CONFIGURAÇÃO DO FIREBASE PARA O HORIZON CRM
// ==========================================
const FIREBASE_CONFIG = {
    apiKey: "AIzaSyDohEVsfJyey8mWDuCIhddMLAOdVxmoACY",
    authDomain: "isaac-araujo-crm.firebaseapp.com",
    projectId: "isaac-araujo-crm",
    storageBucket: "isaac-araujo-crm.firebasestorage.app",
    messagingSenderId: "397091586641",
    appId: "1:397091586641:web:eedeef66027c1f1296ae70"
};

const FIRESTORE_COLLECTIONS = {
    AGENDAMENTOS: 'agendamentos',
    ARTIGOS: 'artigos',
    BLOQUEIOS: 'bloqueios',
    CONFIG: 'configuracoes'
};

const CONFIG_DOC_ID = 'principal';

const firebaseConfigurado =
    typeof firebase !== 'undefined' &&
    Boolean(FIREBASE_CONFIG.apiKey) &&
    !FIREBASE_CONFIG.apiKey.startsWith('COLE_AQUI');

let authInstancia = null;
let dbInstancia = null;

if (firebaseConfigurado) {
    if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
    }
    authInstancia = firebase.auth();
    dbInstancia = firebase.firestore();
}

async function salvarDocumentoFirestore(colecao, docId, dados) {
    if (!dbInstancia) return false;
    await dbInstancia.collection(colecao).doc(docId).set(
        {
            ...dados,
            atualizadoEm: new Date().toISOString()
        },
        { merge: true }
    );
    return true;
}

async function buscarDocumentoFirestore(colecao, docId) {
    if (!dbInstancia) return null;
    const snap = await dbInstancia.collection(colecao).doc(docId).get();
    return snap.exists ? snap.data() : null;
}

async function listarColecaoFirestore(colecao) {
    if (!dbInstancia) return null;
    const snapshot = await dbInstancia.collection(colecao).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

async function excluirDocumentoFirestore(colecao, docId) {
    if (!dbInstancia) return false;
    await dbInstancia.collection(colecao).doc(docId).delete();
    return true;
}

window.HorizonFirebase = {
    isConfigurado: firebaseConfigurado,
    auth: authInstancia,
    db: dbInstancia,
    collections: FIRESTORE_COLLECTIONS,
    configDocId: CONFIG_DOC_ID,
    salvarDocumento: salvarDocumentoFirestore,
    buscarDocumento: buscarDocumentoFirestore,
    listarColecao: listarColecaoFirestore,
    excluirDocumento: excluirDocumentoFirestore
};

