"use client";
import { useState, useEffect } from "react";
import Loading from "@/app/loading";
import { useSession } from "@/contexts/SessionContext";
import { useSafeUser } from "@/contexts/UserContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

function MePage() {
	const { user, loading, isRegistered, error, refetchUser } = useSafeUser();
	const { user: SessionUser, loading: AuthLoading } = useSession();
	const router = useRouter();

	const [isDataStreamComplete, setIsDataStreamComplete] = useState(false);
	const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false);
	const isLoading = loading || AuthLoading;
	useEffect(() => {
		if (user && !loading) {
			const timer = setTimeout(() => {
				setIsDataStreamComplete(true);
			}, 1000);
			return () => clearTimeout(timer);
		}
	}, [user, loading]);
	useEffect(() => {
		if (isLoading || error || hasAttemptedFetch) {
			return;
		}

		if (SessionUser && !user) {
			refetchUser();
			setHasAttemptedFetch(true);
		} else if (!SessionUser) {
			router.push("/users/register");
		}
	}, [isLoading, SessionUser, user, error, router, refetchUser, hasAttemptedFetch]);
	if (isLoading || (!user && !SessionUser)) {
		return (
			<div className="flex min-h-64 items-center justify-center">
				<Loading />
			</div>
		);
	}
	console.log(error);
	if (error) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="relative mx-auto max-w-md overflow-hidden rounded-lg border border-red-400 bg-black p-8 font-mono shadow-lg shadow-red-500/20 backdrop-blur-sm">
					<div className="relative mb-6 overflow-hidden border-red-400 bg-black p-4 text-center">
						<h2 className="matrix-text font-mono text-2xl font-bold text-red-400">
							<span className="matrix-fall">[</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "0.1s" }}
							>
								S
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "0.2s" }}
							>
								Y
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "0.3s" }}
							>
								S
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "0.4s" }}
							>
								T
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "0.5s" }}
							>
								E
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "0.6s" }}
							>
								M
							</span>
							<span className="matrix-fall" style={{ animationDelay: "0.7s" }}>
								_
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "0.8s" }}
							>
								E
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "0.9s" }}
							>
								R
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "1.0s" }}
							>
								R
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "1.1s" }}
							>
								O
							</span>
							<span
								className="matrix-fall rubik-glitch-regular"
								style={{ animationDelay: "1.2s" }}
							>
								R
							</span>
							<span className="matrix-fall" style={{ animationDelay: "1.3s" }}>
								]
							</span>
						</h2>
					</div>
					{!error.includes("429") && (
						<p className="mb-6 text-center text-red-300">
							DATA_STREAM_CORRUPTED: {error}
						</p>
					)}
					{error.includes("429") && (
						<p className="mb-6 text-center text-red-300">
							DATA_STREAM_CORRUPTED: Rate limit exceeded
						</p>
					)}
					<button
						onClick={() => window.location.reload()}
						className="matrix-button w-full rounded border border-red-400 bg-black px-4 py-3 text-red-400 transition-all hover:bg-red-400 hover:text-black hover:shadow-lg hover:shadow-red-400/30"
					>
						REBOOT_SYSTEM
					</button>
				</div>
			</div>
		);
	}

	if (loading || AuthLoading || !isRegistered || !user) {
		return (
			<div className="flex min-h-screen items-center justify-center px-4">
				<div className="glass-card xs:p-6 relative mx-auto w-full max-w-[95%] overflow-hidden rounded-lg border border-[#00FF41] bg-black p-4 text-center font-mono shadow-lg shadow-blue-500/20 backdrop-blur-sm sm:p-8 md:max-w-md">
					<div className="xs:mb-6 xs:p-4 relative mb-4 overflow-hidden border-[#00FF41] p-3 text-center">
						<h2 className="matrix-text xs:text-xl font-mono text-lg font-bold text-[#00FF41] sm:text-2xl">
							<span className="matrix-fall">[</span>
							<span className="rubik-glitch-regular xs:text-sm text-xs md:text-lg">
								PROFILE_NOT_FOUND
							</span>
							<span className="matrix-fall" style={{ animationDelay: "1.8s" }}>
								]
							</span>
						</h2>
					</div>
					<p className="xs:mb-6 xs:text-sm mb-4 text-xs text-[#00FF41] md:text-lg">
						REGISTRATION_SEQUENCE_INCOMPLETE
					</p>
					<div className="xs:space-y-3 space-y-2">
						<Link
							href="/users/register"
							className="matrix-button xs:px-4 xs:py-3 xs:text-sm block w-full rounded border border-[#00FF41] bg-black px-3 py-2 text-xs text-[#00FF41] transition-all hover:bg-[#00FF41] hover:text-black hover:shadow-lg hover:shadow-[#00FF41]/30"
						>
							INITIATE_REGISTRATION
						</Link>
						<Link
							href="/"
							className="matrix-button xs:px-4 xs:py-3 xs:text-sm block w-full rounded border border-gray-400 bg-black px-3 py-2 text-xs text-gray-400 transition-all hover:bg-gray-400 hover:text-black hover:shadow-lg hover:shadow-gray-400/30"
						>
							RETURN_TO_HOME
						</Link>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="relative mx-auto mt-30 mb-15 max-w-4xl overflow-hidden rounded-lg border border-green-400 bg-black p-6 shadow-lg shadow-green-500/20 backdrop-blur-sm">
			<div className="relative mb-4 overflow-hidden border-green-400 bg-black p-3 sm:mb-6 sm:p-4 [@media(min-width:375px)]:mb-5">
				<h2 className="matrix-text text-center font-mono text-lg font-bold text-green-400 sm:text-left sm:text-2xl [@media(min-width:375px)]:text-xl [@media(min-width:425px)]:text-xl">
					<span className="matrix-fall">[</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "0.1s" }}
					>
						S
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "0.2s" }}
					>
						Y
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "0.3s" }}
					>
						S
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "0.4s" }}
					>
						T
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "0.5s" }}
					>
						E
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "0.6s" }}
					>
						M
					</span>
					<span className="matrix-fall" style={{ animationDelay: "0.7s" }}>
						_
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "0.8s" }}
					>
						P
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "0.9s" }}
					>
						R
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "1.0s" }}
					>
						O
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "1.1s" }}
					>
						F
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "1.2s" }}
					>
						I
					</span>
					<span
						className="matrix-fall rubik-glitch-regular"
						style={{ animationDelay: "1.3s" }}
					>
						L
					</span>
					<span
						className="matrix-fall rubik-glitch-regular rubik-glitch-regular"
						style={{ animationDelay: "1.4s" }}
					>
						E
					</span>
					<span className="matrix-fall" style={{ animationDelay: "1.5s" }}>
						]
					</span>
				</h2>
				{/* <div className="matrix-scan absolute bottom-0 left-0 h-0.5 w-full animate-pulse bg-gradient-to-r from-transparent via-green-400 to-transparent"></div> */}
			</div>

			<div className="relative z-10 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 [@media(min-width:375px)]:gap-3.5">
				<div className="space-y-2.5 sm:space-y-3 [@media(min-width:375px)]:space-y-3">
					<div
						className={`matrix-reveal rounded border border-green-600/50 bg-black/80 p-2.5 backdrop-blur-sm sm:p-3 ${isDataStreamComplete ? "data-stream-complete" : ""} [@media(min-width:375px)]:p-3`}
					>
						<label className="matrix-glitch block font-mono text-[10px] font-medium text-green-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-xs">
							IDENTITY: FULL_NAME
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-sm text-green-400 sm:text-lg [@media(min-width:375px)]:text-base [@media(min-width:425px)]:text-base"
							style={{ animationDelay: "0.7s" }}
						>
							{user.first_name} {user.last_name}
						</p>
					</div>

					<div
						className={`matrix-reveal rounded border border-green-600/50 bg-black/80 p-2.5 backdrop-blur-sm sm:p-3 ${isDataStreamComplete ? "data-stream-complete" : ""} [@media(min-width:375px)]:p-3`}
						style={{ animationDelay: "0.2s" }}
					>
						<label className="matrix-glitch block font-mono text-[10px] font-medium text-green-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-xs">
							CONTACT: EMAIL
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-xs break-all text-green-400 sm:text-base [@media(min-width:375px)]:text-sm [@media(min-width:425px)]:text-sm"
							style={{ animationDelay: "0.9s" }}
						>
							{user.email}
						</p>
					</div>

					<div
						className={`matrix-reveal rounded border border-green-600/50 bg-black/80 p-2.5 backdrop-blur-sm sm:p-3 ${isDataStreamComplete ? "data-stream-complete" : ""} [@media(min-width:375px)]:p-3`}
						style={{ animationDelay: "0.4s" }}
					>
						<label className="matrix-glitch block font-mono text-[10px] font-medium text-green-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-xs">
							COMMUNICATION: MOBILE
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-sm text-green-400 sm:text-lg [@media(min-width:375px)]:text-base [@media(min-width:425px)]:text-base"
							style={{ animationDelay: "1.1s" }}
						>
							{user.mobile_no}
						</p>
					</div>
				</div>

				<div className="space-y-2.5 sm:space-y-3 [@media(min-width:375px)]:space-y-3">
					<div
						className={`matrix-reveal rounded border border-green-600/50 bg-black/80 p-2.5 backdrop-blur-sm sm:p-3 ${isDataStreamComplete ? "data-stream-complete" : ""} [@media(min-width:375px)]:p-3`}
						style={{ animationDelay: "0.1s" }}
					>
						<label className="matrix-glitch block font-mono text-[10px] font-medium text-green-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-xs">
							DIVISION: DEPARTMENT
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-sm text-green-400 sm:text-lg [@media(min-width:375px)]:text-base [@media(min-width:425px)]:text-base"
							style={{ animationDelay: "0.8s" }}
						>
							{user.department}
						</p>
					</div>

					<div
						className={`matrix-reveal rounded border border-green-600/50 bg-black/80 p-2.5 backdrop-blur-sm sm:p-3 ${isDataStreamComplete ? "data-stream-complete" : ""} [@media(min-width:375px)]:p-3`}
						style={{ animationDelay: "0.3s" }}
					>
						<label className="matrix-glitch block font-mono text-[10px] font-medium text-green-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-xs">
							CYCLE: YEAR
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-sm text-green-400 sm:text-lg [@media(min-width:375px)]:text-base [@media(min-width:425px)]:text-base"
							style={{ animationDelay: "1.0s" }}
						>
							{user.yearOfStudy}
						</p>
					</div>

					<div
						className={`matrix-reveal rounded border border-green-600/50 bg-black/80 p-2.5 backdrop-blur-sm sm:p-3 ${isDataStreamComplete ? "data-stream-complete" : ""} [@media(min-width:375px)]:p-3`}
						style={{ animationDelay: "0.5s" }}
					>
						<label className="matrix-glitch block font-mono text-[10px] font-medium text-green-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-xs">
							INSTITUTION: COLLEGE
						</label>
						<p
							className="text-glow matrix-type mt-1 font-mono text-sm text-green-400 sm:text-lg [@media(min-width:375px)]:text-base [@media(min-width:425px)]:text-base"
							style={{ animationDelay: "1.2s" }}
						>
							{user.college}
						</p>
					</div>
				</div>
			</div>

			<div className="relative z-10 mt-4 border-t border-green-400/30 pt-4 sm:mt-6 sm:pt-6 [@media(min-width:375px)]:mt-5 [@media(min-width:375px)]:pt-5">
				<div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-2 [@media(min-width:375px)]:gap-3">
					{user.amount_to_be_paid > 0 && (
						<div
							className={`matrix-reveal rounded border border-yellow-600/50 bg-black/80 p-2.5 backdrop-blur-sm sm:p-3 ${isDataStreamComplete ? "data-stream-complete" : ""} [@media(min-width:375px)]:p-3`}
							style={{ animationDelay: "0.6s" }}
						>
							<label className="matrix-glitch block font-mono text-[10px] font-medium text-yellow-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-xs">
								FINANCIAL: PAYABLE_AMOUNT
							</label>
							<p
								className="text-glow matrix-type mt-1 font-mono text-base font-semibold text-yellow-400 sm:text-lg [@media(min-width:375px)]:text-lg"
								style={{ animationDelay: "1.3s" }}
							>
								₹{user.amount_to_be_paid}
							</p>
						</div>
					)}

					{user.payment_type && (
						<div
							className={`matrix-reveal rounded border border-green-600/50 bg-black/80 p-2.5 backdrop-blur-sm sm:p-3 ${isDataStreamComplete ? "data-stream-complete" : ""} [@media(min-width:375px)]:p-3`}
							style={{ animationDelay: "0.7s" }}
						>
							<label className="matrix-glitch block font-mono text-[10px] font-medium text-green-300 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-xs">
								STATUS: PAYMENT_STATUS
							</label>
							<p
								className={`text-glow matrix-type saira-stencil-one-regular mt-1 text-base font-semibold sm:text-lg ${
									user.payment_type?.includes("complete")
										? "text-green-400"
										: "text-yellow-400"
								} [@media(min-width:375px)]:text-lg`}
								style={{ animationDelay: "1.4s" }}
							>
								{user.payment_type
									? user.payment_type.toUpperCase()
									: "PENDING_VERIFICATION"}
							</p>
						</div>
					)}
				</div>
			</div>

			<div className="relative z-10 mt-4 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3 [@media(min-width:375px)]:mt-5 [@media(min-width:375px)]:gap-3">
				{user.amount_to_be_paid > 0 ? (
					<button
						onClick={() => router.push("/payments")}
						disabled
						className="matrix-button w-full cursor-not-allowed rounded border border-yellow-400 bg-black px-3 py-2 font-mono text-xs text-yellow-400 transition-all hover:bg-yellow-400 hover:text-black hover:shadow-lg hover:shadow-yellow-400/30 sm:w-auto sm:px-4 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm"
						style={{ animationDelay: "1.6s" }}
					>
						[PAYMENT_SYSTEM_INCOMING]
					</button>
				) : user.paid ? (
					<span
						className="matrix-button rubik-glitch-regular w-full rounded border border-green-400 bg-green-400/10 px-3 py-2 text-center text-xs text-green-400 sm:w-auto sm:px-4 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm"
						style={{ animationDelay: "1.6s" }}
					>
						VERIFIED
					</span>
				) : (
					<span
						className="matrix-button w-full rounded border border-gray-400 bg-gray-400/10 px-3 py-2 text-center font-serif text-xs text-gray-400 sm:w-auto sm:px-4 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm"
						style={{ animationDelay: "1.6s" }}
					>
						VERIFICATION_PENDING
					</span>
				)}
				{/* <button
					onClick={() => refetchUser()}
					className="matrix-button w-full rounded border border-blue-400 bg-black px-3 py-2 font-mono text-xs text-blue-400 transition-all hover:bg-blue-400 hover:text-black hover:shadow-lg hover:shadow-blue-400/30 sm:w-auto sm:px-4 sm:text-sm [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-sm"
					style={{ animationDelay: "1.7s" }}
				>
					REFRESH_DATA
				</button> */}
			</div>
			<div className="mt-3 text-center text-[10px] text-gray-400 sm:mt-4 sm:text-sm [@media(min-width:375px)]:mt-3.5 [@media(min-width:375px)]:text-xs [@media(min-width:425px)]:text-xs">
				In-case of any doubts or queries, please reach out to{" "}
				<span className="font-mono text-green-400">sristi@jgec.ac.in</span>.
			</div>
		</div>
	);
}

export default MePage;
