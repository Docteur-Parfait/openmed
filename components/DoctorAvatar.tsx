import Image from "next/image";

type DoctorAvatarProps = {
  name: string;
  avatarColor: string;
  image?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
};

const sizeMap = {
  sm: { container: "h-10 w-10", text: "text-sm", imgSize: 40 },
  md: { container: "h-14 w-14", text: "text-lg", imgSize: 56 },
  lg: { container: "h-20 w-20", text: "text-2xl", imgSize: 80 },
  xl: { container: "h-28 w-28", text: "text-3xl", imgSize: 112 },
};

function getInitials(name: string): string {
  const parts = name.replace(/^Dr\.\s*/i, "").trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return parts[0]?.slice(0, 2).toUpperCase() ?? "??";
}

export function DoctorAvatar({
  name,
  avatarColor,
  image,
  size = "md",
  className = "",
}: DoctorAvatarProps) {
  const s = sizeMap[size];
  const initials = getInitials(name);

  if (image) {
    return (
      <div
        className={`${s.container} relative flex-shrink-0 rounded-full overflow-hidden ring-2 ring-white shadow-md ${className}`}
      >
        <Image
          src={image}
          alt={name}
          width={s.imgSize}
          height={s.imgSize}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${s.container} flex flex-shrink-0 items-center justify-center rounded-full ring-2 ring-white shadow-md ${className}`}
      style={{ backgroundColor: avatarColor }}
    >
      <span className={`${s.text} font-bold text-white`}>{initials}</span>
    </div>
  );
}
