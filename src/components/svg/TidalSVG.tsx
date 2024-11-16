import * as React from 'react'

type Props = React.SVGProps<SVGSVGElement>

export const TidalSVG: React.FC<Props> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlSpace="preserve"
    width="1000"
    height="1000"
    viewBox="0 0 1000 1000"
    {...props}
  >
    <g id="251604" transform="translate(500.003 500.002)scale(5.2407)">
      <path
        id="869873"
        fill="currentColor"
        d="m0 0-4.729-4.73L-9.459 0l4.73 4.728Z"
        transform="matrix(6.2943 0 0 -6.2943 29.77 -29.775)"
      ></path>
      <path
        id="756993"
        fill="currentColor"
        d="m0 0-4.729-4.73L-9.459 0l4.73 4.73Z"
        transform="matrix(6.2943 0 0 -6.2943 29.77 29.766)"
      ></path>
      <path
        id="87521"
        fill="currentColor"
        d="m0 0-4.73-4.73L-9.459 0l4.729 4.729Z"
        transform="matrix(6.2943 0 0 -6.2943 -29.767 -29.772)"
      ></path>
      <path
        id="549218"
        fill="currentColor"
        d="m0 0-4.729-4.73L-9.459 0l4.73 4.729Z"
        transform="matrix(6.2943 0 0 -6.2943 89.304 -29.772)"
      ></path>
    </g>
  </svg>
)
