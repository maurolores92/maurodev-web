import styled from "@emotion/styled";
import { Theme } from "@styles/colors";

export const LogoStyled = styled.div`
    position: relative;
    z-index: 3;

    a {
        font-size: 28px;
        line-height: 1.1;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        letter-spacing: -0.02em;
        color: ${Theme.textDefault};
        text-decoration: none;

        span {
            position: relative;
            background: linear-gradient(135deg, #4F81BD 0%, #1F4E79 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;

            [data-theme="dark"] & {
                background: linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            &:after {
                content: "";
                position: absolute;
                bottom: -3px;
                left: 0;
                width: 30%;
                height: 2.5px;
                background: linear-gradient(90deg, #4F81BD 0%, #60A5FA 100%);
                border-radius: 2px;
                transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
        }

        &:hover span:after {
            width: 100%;
        }
    }
`;
