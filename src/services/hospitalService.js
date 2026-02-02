import { db } from "./firebase";
import {
    collection,
    getDocs,
    getDoc,
    doc,
    updateDoc
} from "firebase/firestore";

/* ================= PUBLIC ================= */

export async function getHospitals() {
    const snapshot = await getDocs(collection(db, "hospitals"));
    return snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
    }));
}

export async function getHospital(hospitalId) {
    const ref = doc(db, "hospitals", hospitalId);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data() : null;
}

/* ================= GOVT ADMIN ================= */

export async function allocateFunds(hospitalId, amount) {
    const ref = doc(db, "hospitals", hospitalId);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
        throw new Error("Hospital not found");
    }

    const funds = snap.data().funds || {
        allocated: 0,
        used: 0,
        unallocated: 0
    };

    const addAmount = Number(amount) || 0;
    const newAllocated = funds.allocated + addAmount;
    const newUnallocated = newAllocated - funds.used;

    await updateDoc(ref, {
        "funds.allocated": newAllocated,
        "funds.unallocated": newUnallocated
    });

    return "SUCCESS";
}

/* ================= HOSPITAL ADMIN ================= */

export async function allocateResources(
    hospitalId,
    bedsFund,
    icuFund,
    equipmentFund
) {
    try {
        const ref = doc(db, "hospitals", hospitalId);
        const snap = await getDoc(ref);

        if (!snap.exists()) return "HOSPITAL_NOT_FOUND";

        const hospital = snap.data();

        const beds = Number(bedsFund) || 0;
        const icu = Number(icuFund) || 0;
        const equipment = Number(equipmentFund) || 0;

        const totalUsedNow = beds + icu + equipment;
        const previousUsed = hospital.funds?.used ?? 0;
        const allocated = hospital.funds?.allocated ?? 0;

        if (totalUsedNow > (allocated - previousUsed)) {
            return "INSUFFICIENT_FUNDS";
        }

        await updateDoc(ref, {
            "resource_allocation.beds_fund": beds,
            "resource_allocation.icu_fund": icu,
            "resource_allocation.equipment_fund": equipment,

            "funds.used": previousUsed + totalUsedNow,
            "funds.unallocated": allocated - (previousUsed + totalUsedNow)
        });

        return "SUCCESS";
    } catch (err) {
        console.error(err);
        return "ERROR";
    }
}

/* ================= DOCTOR SPECIALIZATIONS ================= */

export async function updateDoctorSpecialization(
    hospitalId,
    specialization,
    payload
) {
    const ref = doc(db, "hospitals", hospitalId);
    const snap = await getDoc(ref);
    if (!snap.exists()) return "HOSPITAL_NOT_FOUND";

    const hospital = snap.data();
    const specs = { ...(hospital.doctor_specializations || {}) };

    const today = new Date().toISOString().split("T")[0];

    specs[specialization] = {
        ...specs[specialization],
        available: payload.available,
        shifts: payload.shifts,
        today: {
            date: today,
            shifts: payload.shifts
        }
    };

    let totalAvailable = 0;
    Object.values(specs).forEach(s => {
        totalAvailable += Number(s.available || 0);
    });

    const totalDoctors = hospital.facilities?.doctors || 0;

    await updateDoc(ref, {
        doctor_specializations: specs,
        "doctors.available": totalAvailable,
        "doctors.on_leave": totalDoctors - totalAvailable
    });

    return "SUCCESS";
}