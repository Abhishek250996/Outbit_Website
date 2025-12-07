import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      background: string;
      text: string;
      heading: string;
      primary: string;
      secondary: string;
      accent: string;
      link: string;
      linkHover: string;
      inputBg: string;
      inputFocus: string;
    };

    fonts: {
      regular: string;
      bold: string;
    };
  }
}
