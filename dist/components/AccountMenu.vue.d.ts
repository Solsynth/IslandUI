import type { AccountMenuProps } from '../types/chrome';
declare const __VLS_export: import("vue").DefineComponent<AccountMenuProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    signout: () => any;
}, string, import("vue").PublicProps, Readonly<AccountMenuProps> & Readonly<{
    onSignout?: (() => any) | undefined;
}>, {
    account: import("..").AccountIdentity | null;
    signInUrl: string;
    items: import("..").AccountMenuItem[];
    signInLabel: string;
    signOutLabel: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
