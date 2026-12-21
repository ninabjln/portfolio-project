import styled from "styled-components";
import { usePathname, useRouter } from "next/navigation";

type MenuButtonProps = {
  href: string;
  label: string;
};

const MenuButton = ({ label, href }: MenuButtonProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const isActive = pathname === href;

  return (
    <StyledWrapper>
      <button
        onClick={() => {
          router.push(href);
        }}
        className="cta"
      >
        <span
          className={`hover-underline-animation ${isActive ? "active" : ""}`}
        >
          {label}
        </span>
      </button>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .cta {
    border: none;
    background: none;
    cursor: pointer;
    margin-bottom: 14px;
  }

  .cta span {
    font-family: "Roboto Slab", serif;
    padding-bottom: 6px;
    letter-spacing: 1px;
    font-size: 18px;
    color: #7d7d7d;
    font-weight: 500;
    padding-right: 10px;
    text-transform: uppercase;
  }

  .hover-underline-animation {
    position: relative;
    color: #7d7d7d;
  }

  .hover-underline-animation::after {
    content: "";
    position: absolute;
    width: calc(100% - 10px);
    transform: scaleX(0);
    height: 1.5px;
    bottom: 0;
    left: 0;
    background-color: #7d7d7d;
    transform-origin: bottom right;
    transition: transform 0.25s ease-out;
  }

  .cta:hover .hover-underline-animation::after {
    transform: scaleX(1);
    transform-origin: bottom left;
  }

  .hover-underline-animation.active {
    color: #545454;
  }

  .hover-underline-animation.active::after {
    transform: scaleX(1);
    transform-origin: bottom left;
    background-color: #545454;
  }
  @media (min-width: 1024px) {
    .cta {
      margin-bottom: 28px;
    }
    .cta span {
      font-size: 18px;
      line-height: 1.3;
    }

    .hover-underline-animation::after {
      height: 3px;
    }
  }
  }
`;
export default MenuButton;
