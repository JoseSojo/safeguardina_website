
interface FieldProps {
    label: string;
    children: React.ReactNode;
    className?: string;
    ico?: any;
    error?: boolean;
    message?: string;
}

export default function FieldMolecule({ label, ico, children, message, error }: FieldProps) {

    /**
     * <div class="input-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" placeholder="Enter your email" required>
                    <i class="fas fa-envelope"></i>
                    <div class="error-message" id="email-error">Please enter a valid email address</div>
                </div>
     */

    return (
        <div className="input-group relative">
            <label className="label text-sm font-semibold label-text">{label}</label>
            {children}
            {ico && <i className="absolute left-1 top-7 text-[#adb5bd]">{ico}</i>}
            {message && <p className={error ? "error-message" : 'hidden'}>
                {message}
            </p>}
        </div>
    )
}

