import React, { useRef, useState, useEffect } from 'react';
import { Upload, X, Bold, Italic, Underline, Strikethrough, AlignLeft, AlignCenter, AlignRight, List, ListOrdered, Image as ImageIcon, Link, Code, Undo, Redo, Table, Type, Plus, Minus, Trash2, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Layers, PanelTop, PanelBottom, PanelLeft, PanelRight, Split, MoreVertical } from 'lucide-react';
import mammoth from 'mammoth';
import toast from 'react-hot-toast';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  onFileUpload?: (file: File) => Promise<string>;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  disabled = false,
  placeholder = 'Nhập nội dung...',
  onFileUpload
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showLinkDialog, setShowLinkDialog] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [hasSelection, setHasSelection] = useState(false);
  const savedRangeRef = useRef<Range | null>(null);
  const [showListMenu, setShowListMenu] = useState(false);
  const [listType, setListType] = useState<'unordered' | 'ordered-1' | 'ordered-a' | 'ordered-A' | 'ordered-i' | 'ordered-I'>('unordered');
  const [textColor, setTextColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [fontSize, setFontSize] = useState('14');
  const [showTableDialog, setShowTableDialog] = useState(false);
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);
  const [selectedCell, setSelectedCell] = useState<HTMLTableCellElement | null>(null);
  const [selectedCells, setSelectedCells] = useState<HTMLTableCellElement[]>([]);
  const [isSelectingCells, setIsSelectingCells] = useState(false);
  const [selectionStartCell, setSelectionStartCell] = useState<HTMLTableCellElement | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [showSplitDialog, setShowSplitDialog] = useState(false);
  const [splitDirection, setSplitDirection] = useState<'horizontal' | 'vertical'>('horizontal');
  const [splitCount, setSplitCount] = useState(2);
  const [showDeleteMenu, setShowDeleteMenu] = useState(false);

  // Initialize history with initial value
  useEffect(() => {
    if (value && history.length === 0) {
      setHistory([value]);
      setHistoryIndex(0);
    }
  }, [value]);

  const saveToHistory = (content: string) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(content);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      onChange(history[newIndex]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      onChange(history[newIndex]);
    }
  };

  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikeThrough: false,
    justifyLeft: false,
    justifyCenter: false,
    justifyRight: false,
    insertUnorderedList: false,
    insertOrderedList: false
  });
  const [selectedTable, setSelectedTable] = useState<HTMLTableElement | null>(null);
  const [showTableToolbar, setShowTableToolbar] = useState(false);

  // Initialize editor with value
  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  // Update active formats on selection change
  useEffect(() => {
    const updateFormats = () => {
      setActiveFormats({
        bold: document.queryCommandState('bold'),
        italic: document.queryCommandState('italic'),
        underline: document.queryCommandState('underline'),
        strikeThrough: document.queryCommandState('strikeThrough'),
        justifyLeft: document.queryCommandState('justifyLeft'),
        justifyCenter: document.queryCommandState('justifyCenter'),
        justifyRight: document.queryCommandState('justifyRight'),
        insertUnorderedList: document.queryCommandState('insertUnorderedList'),
        insertOrderedList: document.queryCommandState('insertOrderedList')
      });
    };

    const editor = editorRef.current;
    if (editor) {
      editor.addEventListener('keyup', updateFormats);
      editor.addEventListener('mouseup', updateFormats);
      editor.addEventListener('click', updateFormats);
    }

    return () => {
      if (editor) {
        editor.removeEventListener('keyup', updateFormats);
        editor.removeEventListener('mouseup', updateFormats);
        editor.removeEventListener('click', updateFormats);
      }
    };
  }, []);

  // Handle image resize with drag and table selection
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    let isResizing = false;
    let resizeImage: HTMLImageElement | null = null;
    let startX = 0;
    let startY = 0;
    let startWidth = 0;
    let startHeight = 0;

    const handleImageMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLImageElement;
      if (target.tagName === 'IMG') {
        isResizing = true;
        resizeImage = target;
        startX = e.clientX;
        startY = e.clientY;
        startWidth = target.offsetWidth;
        startHeight = target.offsetHeight;
        target.style.cursor = 'nwse-resize';
        target.style.border = '2px solid #3b82f6';
        e.preventDefault();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isResizing && resizeImage) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const newWidth = Math.max(50, startWidth + dx);
        const newHeight = Math.max(50, startHeight + dy);
        resizeImage.style.width = newWidth + 'px';
        resizeImage.style.height = newHeight + 'px';
      }
    };

    const handleMouseUp = () => {
      if (isResizing && resizeImage) {
        isResizing = false;
        resizeImage.style.cursor = 'default';
        resizeImage.style.border = 'none';
        onChange(editor.innerHTML);
        resizeImage = null;
      }
    };

    const handleTableMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const table = target.closest('table');
      const cell = target.closest('td') || target.closest('th');
      
      if (table) {
        setSelectedTable(table as HTMLTableElement);
        setShowTableToolbar(true);
      }
      
      if (cell) {
        setIsSelectingCells(true);
        setSelectionStartCell(cell as HTMLTableCellElement);
        setSelectedCell(cell as HTMLTableCellElement);
        
        // Clear previous selection
        if (editorRef.current) {
          const prevSelected = editorRef.current.querySelectorAll('td.selected-cell, th.selected-cell');
          prevSelected.forEach(el => el.classList.remove('selected-cell'));
        }
        
        // Select initial cell
        setSelectedCells([cell as HTMLTableCellElement]);
        cell.classList.add('selected-cell');
      }
    };

    const handleTableMouseMove = (e: MouseEvent) => {
      if (!isSelectingCells || !selectionStartCell || !selectedTable) return;
      
      const target = e.target as HTMLElement;
      const cell = target.closest('td') || target.closest('th');
      
      if (cell && cell !== selectionStartCell) {
        const startRow = (selectionStartCell.parentElement as HTMLTableRowElement).rowIndex;
        const endRow = (cell.parentElement as HTMLTableRowElement).rowIndex;
        const startCol = selectionStartCell.cellIndex;
        const endCol = cell.cellIndex;
        
        const minRow = Math.min(startRow, endRow);
        const maxRow = Math.max(startRow, endRow);
        const minCol = Math.min(startCol, endCol);
        const maxCol = Math.max(startCol, endCol);
        
        // Clear previous selection
        if (editorRef.current) {
          const prevSelected = editorRef.current.querySelectorAll('td.selected-cell, th.selected-cell');
          prevSelected.forEach(el => el.classList.remove('selected-cell'));
        }
        
        // Select range
        const newSelectedCells: HTMLTableCellElement[] = [];
        for (let r = minRow; r <= maxRow; r++) {
          for (let c = minCol; c <= maxCol; c++) {
            const row = selectedTable.rows[r];
            if (row && row.cells[c]) {
              newSelectedCells.push(row.cells[c] as HTMLTableCellElement);
              row.cells[c].classList.add('selected-cell');
            }
          }
        }
        setSelectedCells(newSelectedCells);
      }
    };

    const handleTableMouseUp = () => {
      setIsSelectingCells(false);
      setSelectionStartCell(null);
    };

    const handleEditorInput = () => {
      if (editorRef.current) {
        saveToHistory(editorRef.current.innerHTML);
      }
    };

    const handleTableClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const table = target.closest('table');
      
      if (!table) {
        setSelectedTable(null);
        setShowTableToolbar(false);
        setSelectedCell(null);
        setSelectedCells([]);
        
        // Clear selection visual feedback
        if (editorRef.current) {
          const prevSelected = editorRef.current.querySelectorAll('td.selected-cell, th.selected-cell');
          prevSelected.forEach(el => el.classList.remove('selected-cell'));
        }
      }
    };

    editor.addEventListener('mousedown', handleImageMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    editor.addEventListener('mousedown', handleTableMouseDown);
    editor.addEventListener('mousemove', handleTableMouseMove);
    document.addEventListener('mouseup', handleTableMouseUp);
    editor.addEventListener('click', handleTableClick);
    editor.addEventListener('input', handleEditorInput);

    return () => {
      editor.removeEventListener('mousedown', handleImageMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      editor.removeEventListener('mousedown', handleTableMouseDown);
      editor.removeEventListener('mousemove', handleTableMouseMove);
      document.removeEventListener('mouseup', handleTableMouseUp);
      editor.removeEventListener('click', handleTableClick);
      editor.removeEventListener('input', handleEditorInput);
    };
  }, [onChange, selectedTable, selectionStartCell, isSelectingCells, saveToHistory]);

  const execCommand = (command: string, value?: string) => {
    // Focus editor before executing command
    if (editorRef.current) {
      editorRef.current.focus();
    }
    // Enable CSS styling
    document.execCommand('styleWithCSS', false, 'true');
    
    // Check if an image is selected and apply alignment to it
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const selectedNode = range.commonAncestorContainer;
      const selectedElement = selectedNode.nodeType === Node.ELEMENT_NODE ? selectedNode as HTMLElement : selectedNode.parentElement;
      const selectedImage = selectedElement?.querySelector('img') || (selectedElement?.tagName === 'IMG' ? selectedElement : null);
      
      if (selectedImage && (command === 'justifyLeft' || command === 'justifyCenter' || command === 'justifyRight')) {
        const img = selectedImage as HTMLImageElement;
        img.style.display = 'block';
        if (command === 'justifyLeft') {
          img.style.marginLeft = '0';
          img.style.marginRight = 'auto';
        } else if (command === 'justifyCenter') {
          img.style.marginLeft = 'auto';
          img.style.marginRight = 'auto';
        } else if (command === 'justifyRight') {
          img.style.marginLeft = 'auto';
          img.style.marginRight = '0';
        }
        if (editorRef.current) {
          onChange(editorRef.current.innerHTML);
          saveToHistory(editorRef.current.innerHTML);
        }
        return;
      }
    }
    
    document.execCommand(command, false, value);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
      saveToHistory(editorRef.current.innerHTML);
    }
  };

  const handleImageUpload = () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          const base64 = reader.result as string;
          execCommand('insertImage', base64);
        };
        reader.readAsDataURL(file);
      }
    };
  };

  const handleLinkSubmit = () => {
    if (linkUrl) {
      // Focus editor first
      if (editorRef.current) {
        editorRef.current.focus();
      }
      
      // Restore the saved selection if exists
      if (savedRangeRef.current) {
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(savedRangeRef.current);
        }
      }
      
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const selectedText = selection.toString();
        
        if (selectedText) {
          document.execCommand('createLink', false, linkUrl);
        } else {
          const linkHTML = `<a href="${linkUrl}" target="_blank">${linkText || linkUrl}</a>&nbsp;`;
          document.execCommand('insertHTML', false, linkHTML);
        }
        
        if (editorRef.current) {
          onChange(editorRef.current.innerHTML);
        }
      }
    }
    setShowLinkDialog(false);
    setLinkUrl('');
    setLinkText('');
    setHasSelection(false);
    savedRangeRef.current = null;
  };

  const handleOpenLinkDialog = () => {
    const selection = window.getSelection();
    const selectedText = selection?.toString() || '';
    const selectedNode = selection?.anchorNode?.parentElement;
    const isImageSelected = selectedNode?.tagName === 'IMG' || selectedNode?.querySelector('img');
    
    // Save the current selection range
    if (selection && selection.rangeCount > 0) {
      savedRangeRef.current = selection.getRangeAt(0).cloneRange();
    }
    
    setHasSelection(!!selectedText || !!isImageSelected);
    setShowLinkDialog(true);
  };

  const handleInsertList = (type: 'unordered' | 'ordered-1' | 'ordered-a' | 'ordered-A' | 'ordered-i' | 'ordered-I' | 'remove') => {
    if (editorRef.current) {
      editorRef.current.focus();
    }
    
    // Restore selection if exists
    if (savedRangeRef.current) {
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(savedRangeRef.current);
      }
    }
    
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const selectedText = selection.toString();
      
      if (type === 'remove') {
        // Remove list formatting - use outdent
        document.execCommand('outdent', false, null);
      } else if (type === 'unordered') {
        // Unordered list - use insertHTML for consistency
        if (selectedText) {
          const html = `<ul style="list-style-type: disc; margin-left: 20px; padding-left: 20px;"><li>${selectedText}</li></ul>`;
          document.execCommand('insertHTML', false, html);
        } else {
          const html = `<ul style="list-style-type: disc; margin-left: 20px; padding-left: 20px;"><li>&nbsp;</li></ul>`;
          document.execCommand('insertHTML', false, html);
        }
      } else {
        // Ordered list with specific style
        const listStyleMap: Record<string, string> = {
          '1': 'decimal',
          'a': 'lower-alpha',
          'A': 'upper-alpha',
          'i': 'lower-roman',
          'I': 'upper-roman'
        };
        const listStyle = listStyleMap[type.replace('ordered-', '')] || 'decimal';
        
        // Create ordered list with CSS list-style-type
        if (selectedText) {
          const html = `<ol style="list-style-type: ${listStyle}; margin-left: 20px; padding-left: 20px;"><li>${selectedText}</li></ol>`;
          document.execCommand('insertHTML', false, html);
        } else {
          const html = `<ol style="list-style-type: ${listStyle}; margin-left: 20px; padding-left: 20px;"><li>&nbsp;</li></ol>`;
          document.execCommand('insertHTML', false, html);
        }
      }
      
      if (editorRef.current) {
        onChange(editorRef.current.innerHTML);
      }
    }
    
    setShowListMenu(false);
    savedRangeRef.current = null;
  };

  const handleTableInsert = () => {
    let tableHTML = '<table style="border-collapse: collapse; width: 100%; margin: 10px 0; border: 2px solid #000;" contenteditable="false">';
    tableHTML += '<tbody>';
    
    for (let i = 0; i < tableRows; i++) {
      tableHTML += '<tr>';
      for (let j = 0; j < tableCols; j++) {
        tableHTML += '<td style="border: 1px solid #000; padding: 8px; min-width: 80px; background: white;" contenteditable="true">&nbsp;</td>';
      }
      tableHTML += '</tr>';
    }
    
    tableHTML += '</tbody>';
    tableHTML += '</table><br>';
    
    document.execCommand('insertHTML', false, tableHTML);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
      saveToHistory(editorRef.current.innerHTML);
    }
    setShowTableDialog(false);
  };

  const handleAddTableRow = (table: HTMLTableElement, position: 'before' | 'after') => {
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    
    const colCount = table.rows[0]?.cells.length || 1;
    const newRow = table.insertRow(position === 'after' ? -1 : 0);
    
    for (let i = 0; i < colCount; i++) {
      const cell = newRow.insertCell(i);
      cell.style.border = '1px solid #000';
      cell.style.padding = '8px';
      cell.style.minWidth = '80px';
      cell.style.background = 'white';
      cell.contentEditable = 'true';
      cell.innerHTML = '&nbsp;';
    }
    
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
      saveToHistory(editorRef.current.innerHTML);
    }
  };

  const handleAddTableColumn = (table: HTMLTableElement, position: 'before' | 'after') => {
    const rows = table.rows;
    
    for (let i = 0; i < rows.length; i++) {
      const cell = rows[i].insertCell(position === 'after' ? -1 : 0);
      cell.style.border = '1px solid #000';
      cell.style.padding = '8px';
      cell.style.minWidth = '80px';
      cell.style.background = 'white';
      cell.contentEditable = 'true';
      cell.innerHTML = '&nbsp;';
    }
    
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
      saveToHistory(editorRef.current.innerHTML);
    }
  };

  const handleDeleteTableRow = (table: HTMLTableElement, rowIndex: number) => {
    if (table.rows.length > 1) {
      table.deleteRow(rowIndex);
      if (editorRef.current) {
        onChange(editorRef.current.innerHTML);
        saveToHistory(editorRef.current.innerHTML);
      }
    }
  };

  const handleDeleteTableColumn = (table: HTMLTableElement, colIndex: number) => {
    const rows = table.rows;
    if (rows[0].cells.length > 1) {
      for (let i = 0; i < rows.length; i++) {
        rows[i].deleteCell(colIndex);
      }
      if (editorRef.current) {
        onChange(editorRef.current.innerHTML);
        saveToHistory(editorRef.current.innerHTML);
      }
    }
  };

  const handleMergeCells = () => {
    if (!selectedCells || selectedCells.length < 2 || !selectedTable) return;
    
    // Sort cells by row and column
    const sortedCells = [...selectedCells].sort((a, b) => {
      const rowA = (a.parentElement as HTMLTableRowElement).rowIndex;
      const rowB = (b.parentElement as HTMLTableRowElement).rowIndex;
      const colA = a.cellIndex;
      const colB = b.cellIndex;
      
      if (rowA !== rowB) return rowA - rowB;
      return colA - colB;
    });
    
    // Use the first cell as the merge target
    const targetCell = sortedCells[0];
    const targetRow = (targetCell.parentElement as HTMLTableRowElement).rowIndex;
    const targetCol = targetCell.cellIndex;
    
    // Calculate the merged area
    const minRow = Math.min(...sortedCells.map(c => (c.parentElement as HTMLTableRowElement).rowIndex));
    const maxRow = Math.max(...sortedCells.map(c => (c.parentElement as HTMLTableRowElement).rowIndex));
    const minCol = Math.min(...sortedCells.map(c => c.cellIndex));
    const maxCol = Math.max(...sortedCells.map(c => c.cellIndex));
    
    // Set rowspan and colspan
    targetCell.rowSpan = maxRow - minRow + 1;
    targetCell.colSpan = maxCol - minCol + 1;
    
    // Combine content from all cells
    const contents = sortedCells.map(c => c.innerHTML).join(' ');
    targetCell.innerHTML = contents;
    
    // Remove other cells
    for (let i = 1; i < sortedCells.length; i++) {
      sortedCells[i].remove();
    }
    
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
      saveToHistory(editorRef.current.innerHTML);
    }
    
    // Clear selection
    setSelectedCells([]);
  };

  const handleDeleteTable = () => {
    if (!selectedTable) return;
    
    selectedTable.remove();
    
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
      saveToHistory(editorRef.current.innerHTML);
    }
    
    // Clear selection and hide toolbar
    setSelectedTable(null);
    setShowTableToolbar(false);
    setSelectedCell(null);
    setSelectedCells([]);
    setShowDeleteMenu(false);
  };

  const handleSplitCells = () => {
    if (!selectedCell || !selectedTable) return;
    
    const cell = selectedCell;
    const row = cell.parentElement as HTMLTableRowElement;
    const rowIndex = row.rowIndex;
    const colIndex = cell.cellIndex;
    
    if (splitDirection === 'horizontal') {
      // Split horizontally (add more columns)
      const currentColSpan = cell.colSpan || 1;
      const newColSpan = Math.floor(currentColSpan / splitCount);
      const remainder = currentColSpan % splitCount;
      
      if (currentColSpan > 1) {
        // Split existing merged cell
        cell.colSpan = newColSpan + remainder;
        
        for (let i = 1; i < splitCount; i++) {
          const newCell = row.insertCell(colIndex + i);
          newCell.style.border = '1px solid #000';
          newCell.style.padding = '8px';
          newCell.style.minWidth = '80px';
          newCell.style.background = 'white';
          newCell.contentEditable = 'true';
          newCell.innerHTML = '&nbsp;';
          newCell.colSpan = newColSpan;
        }
      } else {
        // Split single cell into multiple columns
        cell.colSpan = 1;
        
        for (let i = 1; i < splitCount; i++) {
          const newCell = row.insertCell(colIndex + i);
          newCell.style.border = '1px solid #000';
          newCell.style.padding = '8px';
          newCell.style.minWidth = '80px';
          newCell.style.background = 'white';
          newCell.contentEditable = 'true';
          newCell.innerHTML = '&nbsp;';
        }
      }
    } else {
      // Split vertically (add more rows)
      const currentRowSpan = cell.rowSpan || 1;
      const newRowSpan = Math.floor(currentRowSpan / splitCount);
      const remainder = currentRowSpan % splitCount;
      
      if (currentRowSpan > 1) {
        // Split existing merged cell
        cell.rowSpan = newRowSpan + remainder;
        
        for (let i = 1; i < splitCount; i++) {
          const newRow = selectedTable.insertRow(rowIndex + i);
          for (let j = 0; j < row.cells.length; j++) {
            if (j === colIndex) {
              const newCell = newRow.insertCell(j);
              newCell.style.border = '1px solid #000';
              newCell.style.padding = '8px';
              newCell.style.minWidth = '80px';
              newCell.style.background = 'white';
              newCell.contentEditable = 'true';
              newCell.innerHTML = '&nbsp;';
              newCell.rowSpan = newRowSpan;
            } else {
              const newCell = newRow.insertCell(j);
              newCell.style.border = '1px solid #000';
              newCell.style.padding = '8px';
              newCell.style.minWidth = '80px';
              newCell.style.background = 'white';
              newCell.contentEditable = 'true';
              newCell.innerHTML = '&nbsp;';
            }
          }
        }
      } else {
        // Split single cell into multiple rows
        cell.rowSpan = 1;
        
        for (let i = 1; i < splitCount; i++) {
          const newRow = selectedTable.insertRow(rowIndex + i);
          for (let j = 0; j < row.cells.length; j++) {
            if (j === colIndex) {
              const newCell = newRow.insertCell(j);
              newCell.style.border = '1px solid #000';
              newCell.style.padding = '8px';
              newCell.style.minWidth = '80px';
              newCell.style.background = 'white';
              newCell.contentEditable = 'true';
              newCell.innerHTML = '&nbsp;';
            } else {
              const newCell = newRow.insertCell(j);
              newCell.style.border = '1px solid #000';
              newCell.style.padding = '8px';
              newCell.style.minWidth = '80px';
              newCell.style.background = 'white';
              newCell.contentEditable = 'true';
              newCell.innerHTML = '&nbsp;';
            }
          }
        }
      }
    }
    
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
      saveToHistory(editorRef.current.innerHTML);
    }
    
    setShowSplitDialog(false);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check if it's a Word document
    if (file.name.toLowerCase().endsWith('.docx')) {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer }, {
          styleMap: [
            "p[style-name='Heading 1'] => h1:fresh",
            "p[style-name='Heading 2'] => h2:fresh",
            "p[style-name='Heading 3'] => h3:fresh",
            "p[style-name='Title'] => h1:fresh",
            "p[style-name='Subtitle'] => h2:fresh"
          ],
          convertImage: mammoth.images.imgElement(function(image) {
            return image.read("base64").then(function(imageBuffer) {
              return {
                src: "data:" + image.contentType + ";base64," + imageBuffer
              };
            });
          })
        });

        if (editorRef.current) {
          editorRef.current.innerHTML += result.value;
          onChange(editorRef.current.innerHTML);
        }

        toast.success('Đã chuyển đổi Word sang HTML thành công!');
      } catch (error) {
        toast.error('Không thể chuyển đổi file Word. Vui lòng thử lại.');
      }
    } else if (file.name.toLowerCase().endsWith('.txt')) {
      try {
        const text = await file.text();
        if (editorRef.current) {
          editorRef.current.innerHTML += `<p>${text.replace(/\n/g, '</p><p>')}</p>`;
          onChange(editorRef.current.innerHTML);
        }
        toast.success('Đã chèn nội dung file TXT!');
      } catch (error) {
        toast.error('Không thể đọc file TXT. Vui lòng thử lại.');
      }
    } else {
      toast.error('Chỉ hỗ trợ file .docx và .txt để chèn nội dung.');
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="rich-text-editor">
      <style>{`
        .rich-text-editor .toolbar {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          padding: 8px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem 0.5rem 0 0;
          border-bottom: none;
        }
        .rich-text-editor .toolbar button {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6px 10px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
          color: #475569;
        }
        .rich-text-editor .toolbar button:hover:not(:disabled) {
          background: #e2e8f0;
          color: #1e293b;
        }
        .rich-text-editor .toolbar button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .rich-text-editor .toolbar button.active {
          background: #3b82f6;
          color: white;
          border-color: #3b82f6;
        }
        .rich-text-editor .toolbar .separator {
          width: 1px;
          height: 24px;
          background: #e2e8f0;
          margin: 0 4px;
        }
        .rich-text-editor .editor-content {
          min-height: 300px;
          max-height: 600px;
          padding: 16px;
          border: 1px solid #e2e8f0;
          border-radius: 0 0 0.5rem 0.5rem;
          background: white;
          overflow-y: auto;
          font-size: 14px;
          line-height: 1.6;
        }
        .rich-text-editor .editor-content:focus {
          outline: none;
          border-color: #3b82f6;
        }
        .rich-text-editor .editor-content:empty:before {
          content: attr(data-placeholder);
          color: #94a3b8;
          pointer-events: none;
        }
        .rich-text-editor .editor-content img {
          max-width: 100%;
          height: auto;
          border-radius: 4px;
        }
        .rich-text-editor .editor-content a {
          color: #3b82f6;
          text-decoration: underline;
        }
        .rich-text-editor .editor-content ul {
          list-style-type: disc;
          margin-left: 20px;
          padding-left: 20px;
        }
        .rich-text-editor .editor-content ol {
          list-style-type: decimal;
          margin-left: 20px;
          padding-left: 20px;
        }
        .rich-text-editor .editor-content li {
          margin: 4px 0;
        }
        .rich-text-editor .editor-content table {
          border-collapse: collapse;
          margin: 10px 0;
        }
        .rich-text-editor .editor-content table td {
          border: 1px solid #000;
          padding: 8px;
          min-width: 80px;
          background: white;
        }
        .rich-text-editor .editor-content table td:hover {
          background: #f0f0f0;
        }
        .rich-text-editor .editor-content table td.selected-cell {
          background: #dbeafe;
          border: 2px solid #3b82f6;
        }
        .rich-text-editor .file-upload-section {
          margin-bottom: 12px;
          padding: 12px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
        }
      `}</style>

      {/* File Upload Section */}
      {onFileUpload && !disabled && (
        <div className="file-upload-section">
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".docx,.txt"
              onChange={handleFileSelect}
              disabled={isUploading}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="flex items-center gap-2 px-3 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Upload className="w-4 h-4" />
              {isUploading ? 'Đang tải...' : 'Tải file mô tả'}
            </button>
            <span className="text-xs text-slate-500">DOCX, TXT (chèn nội dung)</span>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="toolbar">
        <button onClick={handleUndo} disabled={disabled || historyIndex <= 0} title="Hoàn tác">
          <Undo className="w-4 h-4" />
        </button>
        <button onClick={handleRedo} disabled={disabled || historyIndex >= history.length - 1} title="Làm lại">
          <Redo className="w-4 h-4" />
        </button>
        
        <div className="separator" />
        
        <button 
          onClick={() => execCommand('bold')} 
          disabled={disabled} 
          title="In đậm"
          className={activeFormats.bold ? 'active' : ''}
        >
          <Bold className="w-4 h-4" />
        </button>
        <button 
          onClick={() => execCommand('italic')} 
          disabled={disabled} 
          title="In nghiêng"
          className={activeFormats.italic ? 'active' : ''}
        >
          <Italic className="w-4 h-4" />
        </button>
        <button 
          onClick={() => execCommand('underline')} 
          disabled={disabled} 
          title="Gạch chân"
          className={activeFormats.underline ? 'active' : ''}
        >
          <Underline className="w-4 h-4" />
        </button>
        <button 
          onClick={() => execCommand('strikeThrough')} 
          disabled={disabled} 
          title="Gạch ngang"
          className={activeFormats.strikeThrough ? 'active' : ''}
        >
          <Strikethrough className="w-4 h-4" />
        </button>
        
        <div className="separator" />
        
        <button 
          onClick={() => execCommand('justifyLeft')} 
          disabled={disabled} 
          title="Căn trái"
          className={activeFormats.justifyLeft ? 'active' : ''}
        >
          <AlignLeft className="w-4 h-4" />
        </button>
        <button 
          onClick={() => execCommand('justifyCenter')} 
          disabled={disabled} 
          title="Căn giữa"
          className={activeFormats.justifyCenter ? 'active' : ''}
        >
          <AlignCenter className="w-4 h-4" />
        </button>
        <button 
          onClick={() => execCommand('justifyRight')} 
          disabled={disabled} 
          title="Căn phải"
          className={activeFormats.justifyRight ? 'active' : ''}
        >
          <AlignRight className="w-4 h-4" />
        </button>
        
        <div className="separator" />
        
        <div className="relative">
          <button 
            onClick={() => {
              const selection = window.getSelection();
              if (selection && selection.rangeCount > 0) {
                savedRangeRef.current = selection.getRangeAt(0).cloneRange();
              }
              setShowListMenu(!showListMenu);
            }}
            disabled={disabled}
            title="Danh sách"
            className={activeFormats.insertUnorderedList || activeFormats.insertOrderedList ? 'active' : ''}
          >
            <List className="w-4 h-4" />
          </button>
          {showListMenu && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-10 min-w-[200px]">
              <div className="p-2">
                <div className="text-xs font-medium text-slate-500 mb-2 px-2">Danh sách không đánh số</div>
                <button
                  onClick={() => handleInsertList('unordered')}
                  className="w-full text-left px-3 py-2 hover:bg-slate-100 rounded text-sm flex items-center gap-2"
                >
                  <List className="w-4 h-4" />
                  Bullet points
                </button>
                <div className="text-xs font-medium text-slate-500 mb-2 mt-3 px-2">Danh sách đánh số</div>
                <button
                  onClick={() => handleInsertList('ordered-1')}
                  className="w-full text-left px-3 py-2 hover:bg-slate-100 rounded text-sm flex items-center gap-2"
                >
                  <ListOrdered className="w-4 h-4" />
                  1, 2, 3, ...
                </button>
                <button
                  onClick={() => handleInsertList('ordered-a')}
                  className="w-full text-left px-3 py-2 hover:bg-slate-100 rounded text-sm flex items-center gap-2"
                >
                  <ListOrdered className="w-4 h-4" />
                  a, b, c, ...
                </button>
                <button
                  onClick={() => handleInsertList('ordered-A')}
                  className="w-full text-left px-3 py-2 hover:bg-slate-100 rounded text-sm flex items-center gap-2"
                >
                  <ListOrdered className="w-4 h-4" />
                  A, B, C, ...
                </button>
                <button
                  onClick={() => handleInsertList('ordered-i')}
                  className="w-full text-left px-3 py-2 hover:bg-slate-100 rounded text-sm flex items-center gap-2"
                >
                  <ListOrdered className="w-4 h-4" />
                  i, ii, iii, ...
                </button>
                <button
                  onClick={() => handleInsertList('ordered-I')}
                  className="w-full text-left px-3 py-2 hover:bg-slate-100 rounded text-sm flex items-center gap-2"
                >
                  <ListOrdered className="w-4 h-4" />
                  I, II, III, ...
                </button>
                <div className="border-t border-slate-200 my-2"></div>
                <button
                  onClick={() => handleInsertList('remove')}
                  className="w-full text-left px-3 py-2 hover:bg-red-50 rounded text-sm flex items-center gap-2 text-red-600"
                >
                  <X className="w-4 h-4" />
                  Xóa định dạng list
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="separator" />
        
        <button onClick={handleOpenLinkDialog} disabled={disabled} title="Thêm link">
          <Link className="w-4 h-4" />
        </button>
        <button onClick={handleImageUpload} disabled={disabled} title="Thêm ảnh">
          <ImageIcon className="w-4 h-4" />
        </button>
        <button onClick={() => {
          const selection = window.getSelection();
          if (selection && selection.toString()) {
            const selectedText = selection.toString();
            const html = `<pre style="background: #1e293b; color: #e2e8f0; padding: 12px; border-radius: 4px; overflow-x: auto; font-family: monospace; white-space: pre-wrap;">${selectedText}</pre>`;
            document.execCommand('insertHTML', false, html);
            if (editorRef.current) {
              onChange(editorRef.current.innerHTML);
            }
          } else {
            const html = `<pre style="background: #1e293b; color: #e2e8f0; padding: 12px; border-radius: 4px; overflow-x: auto; font-family: monospace; white-space: pre-wrap;">Code here...</pre>`;
            document.execCommand('insertHTML', false, html);
            if (editorRef.current) {
              onChange(editorRef.current.innerHTML);
            }
          }
        }} disabled={disabled} title="Code block">
          <Code className="w-4 h-4" />
        </button>
        <button onClick={() => setShowTableDialog(true)} disabled={disabled} title="Tạo bảng">
          <Table className="w-4 h-4" />
        </button>
        
        <div className="separator" />
        
        <select
          onChange={(e) => {
            const size = e.target.value;
            document.execCommand('fontSize', false, size);
            if (editorRef.current) {
              onChange(editorRef.current.innerHTML);
            }
          }}
          disabled={disabled}
          className="px-2 py-1 border border-slate-200 rounded text-sm"
        >
          <option value="1">Rất nhỏ (8px)</option>
          <option value="2">Nhỏ (10px)</option>
          <option value="3">Bình thường (12px)</option>
          <option value="4">Trung bình (14px)</option>
          <option value="5">Lớn (18px)</option>
          <option value="6">Rất lớn (24px)</option>
          <option value="7">Khổng lồ (36px)</option>
        </select>
        
        <div className="separator" />
        
        <div className="relative">
          <button
            onClick={() => document.getElementById('textColorPicker')?.click()}
            disabled={disabled}
            className="flex items-center justify-center"
            title="Màu chữ"
          >
            <Type className="w-4 h-4" style={{ color: textColor }} />
          </button>
          <input
            id="textColorPicker"
            type="color"
            value={textColor}
            onChange={(e) => {
              setTextColor(e.target.value);
              execCommand('foreColor', e.target.value);
            }}
            disabled={disabled}
            className="absolute opacity-0 w-0 h-0"
          />
        </div>
        
        <input
          type="color"
          value={bgColor}
          onChange={(e) => {
            setBgColor(e.target.value);
            execCommand('hiliteColor', e.target.value);
          }}
          disabled={disabled}
          className="w-8 h-8 cursor-pointer"
          title="Màu nền"
        />
      </div>

      {/* Link Dialog */}
      {showLinkDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">
              {hasSelection ? 'Gán đường dẫn' : 'Thêm liên kết'}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">URL</label>
                <input
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                  autoFocus
                />
              </div>
              {!hasSelection && (
                <div>
                  <label className="block text-sm font-medium mb-1">Text hiển thị (tùy chọn)</label>
                  <input
                    type="text"
                    value={linkText}
                    onChange={(e) => setLinkText(e.target.value)}
                    placeholder="Nhập text hiển thị"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                  />
                </div>
              )}
            </div>
            <div className="flex gap-2 mt-6">
              <button
                onClick={handleLinkSubmit}
                className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary/90"
              >
                {hasSelection ? 'Gán' : 'Thêm'}
              </button>
              <button
                onClick={() => {
                  setShowLinkDialog(false);
                  setLinkUrl('');
                  setLinkText('');
                  setHasSelection(false);
                }}
                className="flex-1 border border-slate-200 py-2 rounded-lg hover:bg-slate-50"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table Dialog */}
      {showTableDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">Tạo bảng</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Số dòng</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTableRows(Math.max(1, tableRows - 1))}
                    className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={tableRows}
                    onChange={(e) => setTableRows(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 px-3 py-2 border border-slate-200 rounded-lg text-center"
                    min="1"
                  />
                  <button
                    onClick={() => setTableRows(tableRows + 1)}
                    className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Số cột</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTableCols(Math.max(1, tableCols - 1))}
                    className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={tableCols}
                    onChange={(e) => setTableCols(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 px-3 py-2 border border-slate-200 rounded-lg text-center"
                    min="1"
                  />
                  <button
                    onClick={() => setTableCols(tableCols + 1)}
                    className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button
                onClick={handleTableInsert}
                className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary/90"
              >
                Tạo bảng
              </button>
              <button
                onClick={() => setShowTableDialog(false)}
                className="flex-1 border border-slate-200 py-2 rounded-lg hover:bg-slate-50"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Split Cells Dialog */}
      {showSplitDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">Tách ô</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Hướng tách</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSplitDirection('horizontal')}
                    className={`flex-1 px-4 py-2 border rounded-lg ${splitDirection === 'horizontal' ? 'bg-primary text-white border-primary' : 'border-slate-200 hover:bg-slate-50'}`}
                  >
                    Ngang (cột)
                  </button>
                  <button
                    onClick={() => setSplitDirection('vertical')}
                    className={`flex-1 px-4 py-2 border rounded-lg ${splitDirection === 'vertical' ? 'bg-primary text-white border-primary' : 'border-slate-200 hover:bg-slate-50'}`}
                  >
                    Dọc (dòng)
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Số ô tách thành</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSplitCount(Math.max(2, splitCount - 1))}
                    className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={splitCount}
                    onChange={(e) => setSplitCount(Math.max(2, parseInt(e.target.value) || 2))}
                    className="w-20 px-3 py-2 border border-slate-200 rounded-lg text-center"
                    min="2"
                  />
                  <button
                    onClick={() => setSplitCount(splitCount + 1)}
                    className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <button
                onClick={handleSplitCells}
                className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary/90"
              >
                Tách ô
              </button>
              <button
                onClick={() => setShowSplitDialog(false)}
                className="flex-1 border border-slate-200 py-2 rounded-lg hover:bg-slate-50"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table Management Toolbar */}
      {showTableToolbar && selectedTable && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3 flex flex-wrap gap-2 items-center">
          <span className="text-sm font-medium text-blue-700">Quản lý bảng:</span>
          <div className="h-6 w-px bg-blue-300 mx-1" />
          <button
            onClick={() => handleAddTableRow(selectedTable, 'before')}
            className="flex items-center gap-1 px-2 py-1 bg-white border border-blue-200 rounded text-sm hover:bg-blue-100"
            title="Thêm dòng bên trên"
          >
            <PanelTop className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleAddTableRow(selectedTable, 'after')}
            className="flex items-center gap-1 px-2 py-1 bg-white border border-blue-200 rounded text-sm hover:bg-blue-100"
            title="Thêm dòng bên dưới"
          >
            <PanelBottom className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleAddTableColumn(selectedTable, 'before')}
            className="flex items-center gap-1 px-2 py-1 bg-white border border-blue-200 rounded text-sm hover:bg-blue-100"
            title="Thêm cột bên trái"
          >
            <PanelLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleAddTableColumn(selectedTable, 'after')}
            className="flex items-center gap-1 px-2 py-1 bg-white border border-blue-200 rounded text-sm hover:bg-blue-100"
            title="Thêm cột bên phải"
          >
            <PanelRight className="w-4 h-4" />
          </button>
          <div className="h-6 w-px bg-blue-300 mx-1" />
          <button
            onClick={handleMergeCells}
            className="flex items-center gap-1 px-2 py-1 bg-white border border-purple-200 rounded text-sm hover:bg-purple-100 text-purple-600"
            title="Gộp ô (Kéo thả để chọn nhiều ô)"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <path d="M10 7h4" />
              <path d="M7 10v4" />
              <path d="M17 10v4" />
              <path d="M10 17h4" />
            </svg>
          </button>
          <button
            onClick={() => setShowSplitDialog(true)}
            className="flex items-center gap-1 px-2 py-1 bg-white border border-green-200 rounded text-sm hover:bg-green-100 text-green-600"
            title="Tách ô"
          >
            <Split className="w-4 h-4" />
          </button>
          <div className="h-6 w-px bg-blue-300 mx-1" />
          <div className="relative">
            <button
              onClick={() => setShowDeleteMenu(!showDeleteMenu)}
              className="flex items-center gap-1 px-2 py-1 bg-white border border-red-200 rounded text-sm hover:bg-red-100 text-red-600"
              title="Xóa"
            >
              <Trash2 className="w-4 h-4" />
              <MoreVertical className="w-3 h-3" />
            </button>
            {showDeleteMenu && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-red-200 rounded shadow-lg z-10 min-w-[120px]">
                <button
                  onClick={() => {
                    if (selectedCell) {
                      const row = selectedCell.parentElement as HTMLTableRowElement;
                      const rowIndex = row.rowIndex;
                      handleDeleteTableRow(selectedTable, rowIndex);
                    }
                    setShowDeleteMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-red-50 text-red-600"
                >
                  Xóa dòng
                </button>
                <button
                  onClick={() => {
                    if (selectedCell) {
                      const colIndex = selectedCell.cellIndex;
                      handleDeleteTableColumn(selectedTable, colIndex);
                    }
                    setShowDeleteMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-red-50 text-red-600"
                >
                  Xóa cột
                </button>
                <button
                  onClick={() => {
                    handleDeleteTable();
                    setShowDeleteMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-red-50 text-red-700 font-medium"
                >
                  Xóa bảng
                </button>
              </div>
            )}
          </div>
          <button
            onClick={() => {
              setShowTableToolbar(false);
              setSelectedTable(null);
            }}
            className="ml-auto px-2 py-1 text-slate-500 hover:text-slate-700"
            title="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Editor Content */}
      <div
        ref={editorRef}
        className="editor-content"
        contentEditable={!disabled}
        onInput={handleInput}
        data-placeholder={placeholder}
        suppressContentEditableWarning
      />
    </div>
  );
};
