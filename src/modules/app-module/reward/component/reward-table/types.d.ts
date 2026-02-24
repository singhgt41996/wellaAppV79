
interface Header {
    key: string;   // The key to access data in each row
    value: string; // The display name of the column header
}

export interface TableProps {
    headers: Header[];
    data: { [key: string]: string | number }[];
    onIconPress?: (value) => void; // Make onIconPress optional
    iconColumn?: number; // Index of the column where the icon should appear
}