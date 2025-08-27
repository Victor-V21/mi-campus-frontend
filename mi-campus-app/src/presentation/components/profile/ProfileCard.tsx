import { BadgeCheck, GraduationCap, Mail, NonBinary, User } from "lucide-react";

interface ProfileCardProps {
    name: string | undefined;
    email: string | undefined;
    noAcount?: string | undefined;
    career?: string | undefined;
    avatarUrl?: string | undefined;
}

export const ProfileCard = ({
    name,
    email,
    noAcount,
    career,
    avatarUrl,
}: ProfileCardProps) => {
    return (
        <div className="profile-card">

            {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar" className="avatar" />
            ) : (
                <div className="avatar-fallback">
                    <User size={48} />
                </div>
            )}

            <h2 className="profile-name">
                {name} <BadgeCheck className="icon" />
            </h2>
            <p className="profile-email">
                <Mail className="icon" /> {email}
            </p>
            <p className="profile-detail">
                <GraduationCap className="icon" /> {career}
            </p>
            <p className="profile-detail">
                <Mail className="icon" /> {noAcount}
            </p>
            <span className="badge-unah">UNAH · {noAcount?.slice(0,4)}</span>
        </div>
    );
};
