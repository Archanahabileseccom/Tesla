import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { payeeName, upiId, upiPaymentLink } from "../Data/paymentDetails";

const businessCardUrl = "http://mikivcard.com/tesla-innovation";
const defaultMessage =
	`Hi Tesla Innovation, I'd like to discuss how you can help my organization. Here's my card: ${businessCardUrl}`;
const whatsappUrl =
	`https://wa.me/918870084429?text=${encodeURIComponent(defaultMessage)}`;

function WhatsAppChat() {
	const [isQrOpen, setIsQrOpen] = useState(false);

	useEffect(() => {
		if (!isQrOpen) return undefined;

		const handleKeyDown = (event) => {
			if (event.key === "Escape") setIsQrOpen(false);
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isQrOpen]);

	return (
		<>
			<style>{`
				.tesla-qr-button {
					position: fixed;
					right: 33px;
					bottom: 108px;
					z-index: 81;
					width: 58px;
					height: 58px;
					display: grid;
					place-items: center;
					padding: 0;
					border: 1px solid rgba(23, 61, 158, 0.12);
					border-radius: 50%;
					background: #fff;
					color: #173d9e;
					cursor: pointer;
					box-shadow: 0 10px 28px rgba(23, 61, 158, 0.16);
					animation: tesla-qr-enter 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
					transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
				}

				.tesla-qr-button:hover,
				.tesla-qr-button:focus-visible {
					transform: translateY(-4px);
					border-color: rgba(23, 61, 190, 0.24);
					box-shadow: 0 14px 34px rgba(23, 61, 43, 0.22);
				}

				.tesla-qr-button:focus-visible {
					outline: 3px solid rgba(32, 81, 232, 0.28);
					outline-offset: 4px;
				}

				.tesla-qr-button svg {
					width: 27px;
					height: 27px;
				}

				.tesla-qr-overlay {
					position: fixed;
					inset: 0;
					z-index: 1000;
					display: grid;
					place-items: center;
					padding: 20px;
					background: rgba(5, 24, 68, 0.66);
					backdrop-filter: blur(8px);
				}

				.tesla-qr-dialog {
					position: relative;
					width: min(100%, 430px);
					max-height: calc(100dvh - 40px);
					overflow-y: auto;
					padding: 38px 34px 30px;
					border: 1px solid rgba(23, 61, 190, 0.10);
					border-radius: 24px;
					background: #fff;
					color: #173d2b;
					text-align: center;
					font-family: "DM Sans", "Segoe UI", sans-serif;
					box-shadow: 0 24px 70px rgba(4, 27, 82, 0.32);
					animation: tesla-qr-card-enter 220ms ease-out both;
				}

				.tesla-qr-close {
					position: absolute;
					top: 14px;
					right: 14px;
					width: 40px;
					height: 40px;
					display: grid;
					place-items: center;
					padding: 0;
					border: 1px solid #dde5f2;
					border-radius: 50%;
					background: #f7f9fd;
					color: #173d9e;
					cursor: pointer;
					transition: background 160ms ease, transform 160ms ease;
				}

				.tesla-qr-close:hover,
				.tesla-qr-close:focus-visible {
					background: #edf2ff;
					transform: rotate(6deg);
				}

				.tesla-qr-close:focus-visible {
					outline: 3px solid rgba(32, 81, 232, 0.22);
					outline-offset: 3px;
				}

				.tesla-qr-close svg {
					width: 20px;
					height: 20px;
				}

				.tesla-qr-dialog h2 {
					max-width: 320px;
					margin: 0 auto 9px;
					color: #123879;
					font-size: 25px;
					line-height: 1.25;
					letter-spacing: -0.3px;
				}

				.tesla-qr-instruction {
					margin: 0;
					color: #68758a;
					font-size: 15px;
					line-height: 1.55;
				}

				.tesla-qr-code {
					display: block;
					width: min(250px, calc(100% - 30px));
					height: auto;
					margin: 24px auto 16px;
					padding: 12px;
					border: 1px solid #e3e8f2;
					border-radius: 16px;
					background: #fff;
					box-shadow: 0 10px 28px rgba(16, 48, 116, 0.10);
				}

				.tesla-qr-link {
					display: inline-flex;
					align-items: center;
					justify-content: center;
					min-height: 44px;
					padding: 10px 18px;
					border-radius: 999px;
					background: #173d9e;
					color: #fff;
					font-size: 14px;
					font-weight: 700;
					text-decoration: none;
					overflow-wrap: anywhere;
					transition: background 160ms ease, transform 160ms ease;
				}

				.tesla-qr-link:hover,
				.tesla-qr-link:focus-visible {
					background: #2051e8;
					transform: translateY(-2px);
				}

				.tesla-qr-payee {
					margin: 0 0 12px;
					color: #52627e;
					font-size: 13px;
					line-height: 1.5;
				}

				@keyframes tesla-qr-enter {
					from { opacity: 0; transform: translateY(10px) scale(0.94); }
					to { opacity: 1; transform: translateY(0) scale(1); }
				}

				@keyframes tesla-qr-card-enter {
					from { opacity: 0; transform: translateY(12px) scale(0.97); }
					to { opacity: 1; transform: translateY(0) scale(1); }
				}

				.tesla-whatsapp-button {
					position: fixed;
					right: 28px;
					bottom: 28px;
					z-index: 81;
					width: 62px;
					height: 62px;
					display: grid;
					place-items: center;
					border: 2px solid #fff;
					border-radius: 50%;
					background: #25d366;
					box-shadow: 0 8px 22px rgba(20, 90, 52, 0.28);
					color: #fff;
					padding: 0;
					cursor: pointer;
					isolation: isolate;
					text-decoration: none;
					animation: tesla-whatsapp-pulse 2s ease-out infinite;
					transition: transform 160ms ease, background 160ms ease;
				}

				.tesla-whatsapp-label {
					position: absolute;
					bottom: calc(100% + 12px);
					left: 50%;
					padding: 8px 12px;
					border-radius: 8px;
					background: #173d2b;
					color: #fff;
					font-family: "DM Sans", "Segoe UI", sans-serif;
					font-size: 14px;
					font-weight: 600;
					line-height: 1;
					white-space: nowrap;
					opacity: 0;
					transform: translate(-50%, 4px);
					pointer-events: none;
					transition: opacity 160ms ease, transform 160ms ease;
				}

				.tesla-whatsapp-label::after {
					position: absolute;
					top: 100%;
					left: 50%;
					width: 8px;
					height: 8px;
					background: #173d2b;
					content: "";
					transform: translate(-50%, -50%) rotate(45deg);
				}

				.tesla-whatsapp-button:hover .tesla-whatsapp-label,
				.tesla-whatsapp-button:focus-visible .tesla-whatsapp-label {
					opacity: 1;
					transform: translate(-50%, 0);
				}

				.tesla-whatsapp-button:hover {
					transform: translateY(-2px);
					background: #1ebe5d;
				}

				.tesla-whatsapp-button:focus-visible {
					outline: 3px solid #173dbe;
					outline-offset: 3px;
				}

				.tesla-whatsapp-button svg {
					position: relative;
					z-index: 1;
					width: 31px;
					height: 31px;
				}

				@keyframes tesla-whatsapp-pulse {
					0%, 100% { box-shadow: 0 8px 22px rgba(20, 90, 52, 0.28), 0 0 0 0 rgba(37, 211, 102, 0.42); }
					50% { box-shadow: 0 8px 22px rgba(20, 90, 52, 0.28), 0 0 0 9px rgba(37, 211, 102, 0); }
				}

				@media (max-width: 600px) {
					.tesla-qr-button {
						right: 15px;
						bottom: max(164px, calc(env(safe-area-inset-bottom) + 148px));
						width: 56px;
						height: 56px;
					}

					.tesla-whatsapp-button {
						right: 16px;
						bottom: max(16px, env(safe-area-inset-bottom));
						width: 56px;
						height: 56px;
					}

					.tesla-qr-dialog {
						width: min(100%, 390px);
						padding: 34px 20px 24px;
						border-radius: 20px;
					}

					.tesla-qr-dialog h2 {
						padding: 0 34px;
						font-size: 21px;
					}

					.tesla-qr-code {
						width: min(220px, calc(100% - 24px));
						margin-top: 20px;
					}
				}

				@media (prefers-reduced-motion: reduce) {
					.tesla-whatsapp-button {
						animation: none;
						transition: none;
					}

					.tesla-qr-button,
					.tesla-qr-dialog {
						animation: none;
						transition: none;
					}

					.tesla-whatsapp-label {
						transition: none;
					}
				}
			`}</style>
			<button
				className="tesla-qr-button"
				type="button"
				onClick={() => setIsQrOpen(true)}
				aria-label="Show UPI payment QR code"
				aria-expanded={isQrOpen}
				title="Scan to pay with Google Pay or another UPI app"
			>
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
					<rect x="3" y="3" width="6" height="6" rx="1" />
					<rect x="15" y="3" width="6" height="6" rx="1" />
					<rect x="3" y="15" width="6" height="6" rx="1" />
					<path d="M15 15h2v2h-2zM19 15h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2z" />
				</svg>
			</button>
			<a
				className="tesla-whatsapp-button"
				href={whatsappUrl}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Chat with Tesla Innovation on WhatsApp"
				title="Chat with us on WhatsApp"
			>
				<span className="tesla-whatsapp-label" aria-hidden="true">WhatsApp</span>
				<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path d="M12.04 2a9.94 9.94 0 0 0-8.52 15.05L2 22l5.08-1.33A9.94 9.94 0 1 0 12.04 2Zm0 18.1a8.14 8.14 0 0 1-4.15-1.13l-.3-.18-3.02.79.81-2.94-.2-.31A8.15 8.15 0 1 1 12.04 20.1Zm4.47-6.1c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.39-.4-.54-.41l-.46-.01c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.09 3.62.57.25 1.01.4 1.35.51.57.18 1.09.16 1.5.1.46-.07 1.43-.59 1.63-1.15.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28Z" />
				</svg>
			</a>
			{isQrOpen && (
				<div
					className="tesla-qr-overlay"
					onClick={(event) => {
						if (event.target === event.currentTarget) setIsQrOpen(false);
					}}
				>
					<section
						className="tesla-qr-dialog"
						role="dialog"
						aria-modal="true"
						aria-labelledby="tesla-qr-title"
					>
						<button
							className="tesla-qr-close"
							type="button"
							onClick={() => setIsQrOpen(false)}
							aria-label="Close QR code"
						>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
								<path d="M6 6l12 12M18 6L6 18" />
							</svg>
						</button>
						<h2 id="tesla-qr-title">Scan to Connect with Tesla Innovation</h2>
						<p className="tesla-qr-instruction">Scan the QR code to connect with us.</p>
						<QRCodeSVG
							className="tesla-qr-code"
							value={upiPaymentLink}
							size={220}
							level="H"
							includeMargin
							title={`UPI payment QR code for ${payeeName}`}
						/>
						<p className="tesla-qr-payee">
							<strong>{payeeName}</strong>
							<br />
							UPI ID: {upiId}
						</p>
						<a
							className="tesla-qr-link"
							href={upiPaymentLink}
						>
							Open a UPI app
						</a>
					</section>
				</div>
			)}
		</>
	);
}

export default WhatsAppChat;