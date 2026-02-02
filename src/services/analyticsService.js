import { ref, runTransaction } from "firebase/database";
import { db } from "./firebase";

// Increment unique public users count
export const incrementUniquePublicUser = async () => {
    const countRef = ref(db, "analytics/public_unique_users/total");

    await runTransaction(countRef, (current) => {
        return (current || 0) + 1;
    });
};