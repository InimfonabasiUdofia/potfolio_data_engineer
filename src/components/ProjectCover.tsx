// ProjectCover: SVG illustration above each project card (clickstream, warehouse, quality).
type ProjectCoverProps = {
  index: string
}

export function ProjectCover({ index }: ProjectCoverProps) {
  return (
    <div className="relative h-40 w-full overflow-hidden bg-ink">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(184,191,174,0.2),transparent_55%)]"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {index === '01' && (
          <>
            <rect
              x="40"
              y="42"
              width="220"
              height="10"
              rx="5"
              fill="#B8BFAE"
              opacity="0.9"
            />
            <rect
              x="70"
              y="68"
              width="160"
              height="10"
              rx="5"
              fill="#B8BFAE"
              opacity="0.55"
            />
            <rect
              x="52"
              y="94"
              width="190"
              height="10"
              rx="5"
              fill="#B8BFAE"
              opacity="0.3"
            />
            <circle
              cx="318"
              cy="80"
              r="34"
              fill="none"
              stroke="#7C8471"
              strokeWidth="2"
              strokeDasharray="4 6"
            />
            <circle cx="318" cy="80" r="10" fill="#B8BFAE" />
          </>
        )}
        {index === '02' && (
          <>
            <path
              d="M56 112 200 52l144 60-144 60z"
              fill="none"
              stroke="#B8BFAE"
              strokeWidth="2"
              opacity="0.9"
            />
            <path
              d="M90 112 200 74l110 38-110 38z"
              fill="none"
              stroke="#B8BFAE"
              strokeWidth="2"
              opacity="0.6"
            />
            <path
              d="M124 112 200 96l76 16-76 16z"
              fill="none"
              stroke="#B8BFAE"
              strokeWidth="2"
              opacity="0.35"
            />
            <circle cx="318" cy="80" r="26" fill="#7C8471" opacity="0.4" />
          </>
        )}
        {index === '03' && (
          <>
            <path
              d="M200 38l92 36v56c0 52-39 84-92 102-53-18-92-50-92-102V74z"
              fill="none"
              stroke="#B8BFAE"
              strokeWidth="2.5"
            />
            <path
              d="M172 80l24 24 52-54"
              fill="none"
              stroke="#B8BFAE"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="266"
              y="52"
              width="76"
              height="9"
              rx="4.5"
              fill="#B8BFAE"
              opacity="0.5"
            />
            <rect
              x="282"
              y="74"
              width="56"
              height="9"
              rx="4.5"
              fill="#B8BFAE"
              opacity="0.3"
            />
          </>
        )}
      </svg>
    </div>
  )
}
