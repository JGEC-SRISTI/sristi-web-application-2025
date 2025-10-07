export interface OfflinePayment {
	receiptNumber: string;
	receiptURL: string;
	amountPaid: number;
}
export interface Coordinates {
	lat: number;
	lng: number;
}

/**
 *
 * first time show 1000 user pays 200-> amt redyucs to 800 -> user sees that -> user then come back and pays 800 -> amt becomes 0-> user waits
 *
 * !how do the user ssee it ?
 * ? DONE: added to saved_user_data a colm named amount_to_be_paid
 * !hwo will the deduction work?
 * ? DONE: update the saved_user_data everytime a user makes a payment
 * !how to make sure the users don't overpay?
 * ?DONE: adding max in input
 *
 * !hwo to make sure that the user don't get acces to the events unless he is verified
 * ? DONE: so if the user makes 1 offline payment in its payment lifecycle the enitrre status will be offline of the payment status AND by default i have set the status value to online
 * ? so if some one pays online in their entitre life cycle they will be auto verified without the admin intervention but that's not the case for offline payments where the admin needs to verify the proofs sent
 *
 * admin sees the payments that have rer4axched 1000-> checks proofs(photo AND Recipt number) -> verifies them
 *
 *
 * ! how will the admin be niotified if the user pays 1000?
 * ! how much trustable the proof is ?
 *
 *
 */

// ! PENDING TASK: UPLOAD A PIC INTEGRATION
