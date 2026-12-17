import type { InterfaceAppTheme } from "@/app/token.theme";

declare module "styled-components" {
  export interface DefaultTheme extends InterfaceAppTheme {}
}
