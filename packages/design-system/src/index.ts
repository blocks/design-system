// Public named exports. Each family adds explicit re-exports here; this module
// never carries a client directive.

// Layout
export { Box } from "./components/box/box.js";
export type { BaseBoxProps, BoxProps } from "./components/box/box.js";
export { Stack } from "./components/stack/stack.js";
export type { StackProps } from "./components/stack/stack.js";
export { Grid } from "./components/grid/grid.js";
export type { GridColumns, GridProps } from "./components/grid/grid.js";
export { Container } from "./components/container/container.js";
export type { ContainerProps } from "./components/container/container.js";
export { Measure } from "./components/measure/measure.js";
export type { MeasureProps } from "./components/measure/measure.js";

// Typography
export { Text } from "./components/typography/text.js";
export type { BaseTextProps, TextProps } from "./components/typography/text.js";
export { Heading } from "./components/typography/heading.js";
export type { HeadingProps } from "./components/typography/heading.js";
export { Body, BodySmall } from "./components/typography/body.js";
export type { BodyProps } from "./components/typography/body.js";

export { Prose } from "./components/prose/prose.js";
export type { ProseProps } from "./components/prose/prose.js";
export { Code } from "./components/prose/code.js";
export type { CodeProps } from "./components/prose/code.js";
export { Pre } from "./components/prose/pre.js";
export type { PreProps } from "./components/prose/pre.js";

// Actions and content
export { Button } from "./components/button/button.js";
export type { BaseButtonProps, ButtonProps, ButtonSize, ButtonVariant } from "./components/button/button.js";
export { Card } from "./components/card/card.js";
export type { CardProps } from "./components/card/card.js";
export { Media, MediaImage, MediaOverlay } from "./components/media/media.js";
export type {
  BaseMediaImageProps,
  MediaAspectRatio,
  MediaFit,
  MediaImageProps,
  MediaOverlayPlacement,
  MediaOverlayProps,
  MediaProps,
} from "./components/media/media.js";
export { Badge } from "./components/status/badge.js";
export type { BadgeProps, BadgeTone } from "./components/status/badge.js";
export { Spinner } from "./components/status/spinner.js";
export type { SpinnerProps } from "./components/status/spinner.js";

// Native form controls
export { Label } from "./components/input/label.js";
export type { LabelProps } from "./components/input/label.js";
export { Input, InputAddon, InputGroup, InputLabel, InputSelect, InputWrap, useControlClassName } from "./components/input/input.js";
export type {
  ControlSize,
  FieldStyleProps,
  InputAddonProps,
  InputGroupProps,
  InputLabelProps,
  InputProps,
  InputVariant,
  InputWrapProps,
  NativeSelectProps,
} from "./components/input/input.js";
export { Textarea } from "./components/input/textarea.js";
export type { TextareaProps } from "./components/input/textarea.js";

// Field is a "use client" module: import its parts by name from a Server Component.
export { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "./components/field/field.js";
export type {
  FieldControlProps,
  FieldDescriptionProps,
  FieldErrorProps,
  FieldLabelProps,
  FieldProps,
} from "./components/field/field.js";

// Choice controls ("use client" modules)
export { Checkbox } from "./components/checkbox/checkbox.js";
export type { CheckboxProps } from "./components/checkbox/checkbox.js";
export { Radio, RadioGroup } from "./components/radio/radio.js";
export type { RadioGroupProps, RadioProps } from "./components/radio/radio.js";
export { Switch } from "./components/switch/switch.js";
export type { SwitchProps } from "./components/switch/switch.js";
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
} from "./components/select/select.js";
export type {
  SelectContentProps,
  SelectGroupLabelProps,
  SelectGroupProps,
  SelectItemProps,
  SelectLabelProps,
  SelectProps,
  SelectSeparatorProps,
  SelectTriggerProps,
} from "./components/select/select.js";

export { Separator } from "./components/separator/separator.js";
export type { SeparatorProps } from "./components/separator/separator.js";

// Overlays ("use client" modules: import parts by name from a Server Component)
export { Modal, ModalBody, ModalClose, ModalContent, ModalFooter, ModalHeader, ModalTrigger } from "./components/modal/modal.js";
export type {
  ModalBodyProps,
  ModalCloseProps,
  ModalContentProps,
  ModalFooterProps,
  ModalHeaderProps,
  ModalProps,
  ModalSize,
  ModalTriggerProps,
} from "./components/modal/modal.js";

export {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./components/popover/popover.js";
export type {
  PopoverCloseProps,
  PopoverDescriptionProps,
  PopoverProps,
  PopoverTitleProps,
  PopoverTriggerProps,
} from "./components/popover/popover.js";

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./components/tooltip/tooltip.js";
export type { TooltipProps, TooltipProviderProps, TooltipTriggerProps } from "./components/tooltip/tooltip.js";

export {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "./components/menu/menu.js";
export type {
  MenuCheckboxItemProps,
  MenuItemProps,
  MenuLinkItemProps,
  MenuProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuTriggerProps,
} from "./components/menu/menu.js";

// Toasts ("use client" modules: call the helpers from client code)
export {
  toast,
  toastDismiss,
  toastError,
  toastInfo,
  toastLoading,
  toastManager,
  toastPromise,
  toasts,
  toastSuccess,
  toastUpdate,
  toastWarning,
} from "./components/toast/toast.js";
export type { ToastOptions, ToastType } from "./components/toast/toast.js";
export { Toaster } from "./components/toast/toaster.js";

// Data
export {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "./components/table/table.js";
export type {
  TableBodyProps,
  TableCellProps,
  TableContainerProps,
  TableHeaderProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
} from "./components/table/table.js";

// Navigation
export { Link } from "./components/link/link.js";
export type { LinkDecoration, LinkProps } from "./components/link/link.js";
export { Breadcrumb, BreadcrumbItem, BreadcrumbRoot } from "./components/navigation/breadcrumb.js";
export type { BreadcrumbItemProps, BreadcrumbRootProps } from "./components/navigation/breadcrumb.js";
export { Sidebar, SidebarDivider, SidebarItem, SidebarRoot, SidebarSection } from "./components/navigation/sidebar.js";
export type {
  SidebarDividerProps,
  SidebarItemProps,
  SidebarRootProps,
  SidebarSectionProps,
} from "./components/navigation/sidebar.js";
// AppLayout is a "use client" module: import its parts by name from a Server Component.
export {
  AppLayout,
  AppLayoutContent,
  AppLayoutMain,
  AppLayoutProvider,
  AppLayoutRoot,
  AppLayoutSidebar,
  AppLayoutTopBar,
  useAppLayout,
} from "./components/app-layout/app-layout.js";
export type {
  AppLayoutContentProps,
  AppLayoutMainProps,
  AppLayoutProviderProps,
  AppLayoutRootProps,
  AppLayoutSidebarProps,
  AppLayoutTopBarProps,
} from "./components/app-layout/app-layout.js";
export { SidebarToggle } from "./components/app-layout/sidebar-toggle.js";
export type { SidebarToggleProps } from "./components/app-layout/sidebar-toggle.js";
// NavList is a "use client" module: import its parts by name from a Server Component.
export { NavList, NavListGroup, NavListHeading, NavListItem, NavListSection } from "./components/nav-list/nav-list.js";
export type {
  NavListGroupProps,
  NavListHeadingProps,
  NavListItemProps,
  NavListProps,
  NavListSectionProps,
} from "./components/nav-list/nav-list.js";
// Tabs is a "use client" module: import its parts by name from a Server Component.
export { Tabs, TabsList, TabsPanel, TabsTab } from "./components/tabs/tabs.js";
export type { TabsListProps, TabsPanelProps, TabsProps, TabsTabProps } from "./components/tabs/tabs.js";

// Style helpers (server-safe: they only return class names)
export { clsx } from "./shared/clsx.js";
export { cva } from "./shared/cva.js";
export { useBorderRadius } from "./shared/useBorderRadius.js";
export { useBorderStyle } from "./shared/useBorderStyle.js";
export { useFontFamily } from "./shared/useFontFamily.js";
export { useFontWeight } from "./shared/useFontWeight.js";
export { useMargin } from "./shared/useMargin.js";
export { usePadding } from "./shared/usePadding.js";

// Shared prop types
export type { ElementProps, EscapeHatchProps, PolymorphicProps } from "./shared/escape-hatch.js";
export type { ResponsiveObject, ResponsiveValue } from "./shared/responsive.js";
export type { BorderRadiusProps } from "./shared/useBorderRadius.js";
export type { BorderStyleProps } from "./shared/useBorderStyle.js";
export type { FontFamilyProps } from "./shared/useFontFamily.js";
export type { FontWeightProps } from "./shared/useFontWeight.js";
export type { MarginProps, MarginSpaceValue } from "./shared/useMargin.js";
export type { PaddingProps } from "./shared/usePadding.js";
export type { PortalContainer, Unstyled } from "./shared/unstyled.js";
