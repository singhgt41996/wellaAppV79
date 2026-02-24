export interface ClickPictureProps {
  title: string;
  captureImg: () => void;
  isImageCaptured: boolean;
  removeImg: () => void;
  label: string;
  isRequred: boolean;
  isView?: boolean = false;
  wantCross?: boolean = false;
}
