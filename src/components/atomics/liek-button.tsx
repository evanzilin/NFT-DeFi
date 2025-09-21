import * as React from "react";

export default function LikeButton({
  className,
  color,
  onClick,
}: {
  className?: string;
  color?: string;
  onClick?: (event: React.MouseEvent) => void;
}) {
  return (
    <div
      className={`${className} flex items-center justify-center relative`}
      onClick={onClick}
    >
      <svg
        width="35"
        height="31"
        viewBox="0 0 35 31"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M31.1111 0.000251856V3.8752H35C35 7.75016 35 11.6251 35 15.5001H34.9997V15.5005H31.1113V19.375H27.2223V23.25H27.2222H23.3334V27.1249H19.4446V31H15.5557V27.1249H11.6668V23.25H7.77797H7.77785V19.375H3.88911V15.5005H3.88899V15.5006H0C0 11.625 0.000518158 7.75055 0.000518158 3.87547H3.88911V3.87533H3.88899V0.000251856H3.88911V0L15.5556 0.000125928V3.8752H19.4444V0.000125928L31.1111 0.000251856Z"
          fill={color ? color : "#FF0000"}
        />
      </svg>
    </div>
  );
}
