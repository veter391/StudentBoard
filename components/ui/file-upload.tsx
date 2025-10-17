"use client"

import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, File, X, Check } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { Button } from "./button"

interface FileUploadProps {
  accept?: Record<string, string[]>
  maxSize?: number
  onFileSelect: (file: File) => void
  currentFile?: File | string | null
  onRemove?: () => void
  label?: string
  helperText?: string
  error?: string
  disabled?: boolean
  className?: string
}

// Helper function to check if value is a File object
const isFileObject = (value: any): value is File => {
  return value !== null &&
         value !== undefined &&
         typeof value === 'object' &&
         'name' in value &&
         'size' in value &&
         'type' in value
}

export function FileUpload({
  accept = { "application/pdf": [".pdf"] },
  maxSize = 5 * 1024 * 1024, // 5MB default
  onFileSelect,
  currentFile,
  onRemove,
  label,
  helperText,
  error,
  disabled,
  className,
}: FileUploadProps) {
  const [uploadError, setUploadError] = useState<string>("")

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      setUploadError("")

      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0]
        if (rejection.errors[0]?.code === "file-too-large") {
          setUploadError(`El archivo es muy grande. Máximo ${maxSize / 1024 / 1024}MB`)
        } else if (rejection.errors[0]?.code === "file-invalid-type") {
          setUploadError("Tipo de archivo no permitido")
        } else {
          setUploadError("Error al cargar el archivo")
        }
        return
      }

      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0])
      }
    },
    [maxSize, onFileSelect]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple: false,
    disabled,
  })

  const hasFile = currentFile !== null && currentFile !== undefined
  const fileName = isFileObject(currentFile) ? currentFile.name :
                   typeof currentFile === "string" ? currentFile.split("/").pop() : ""

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label}
        </label>
      )}

      {!hasFile ? (
        <div
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
            isDragActive
              ? "border-primary bg-primary/5"
              : "border-gray-300 hover:border-primary/50 hover:bg-gray-50",
            disabled && "opacity-50 cursor-not-allowed",
            error && "border-destructive"
          )}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-sm text-gray-600 mb-1">
            {isDragActive ? (
              <span className="text-primary font-medium">Suelta el archivo aquí</span>
            ) : (
              <>
                <span className="text-primary font-medium">Haz clic para subir</span> o
                arrastra y suelta
              </>
            )}
          </p>
          {helperText && <p className="text-xs text-gray-500">{helperText}</p>}
        </div>
      ) : (
        <div className="border rounded-lg p-4 bg-gray-50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <File className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{fileName}</p>
              {isFileObject(currentFile) && (
                <p className="text-xs text-gray-500">
                  {(currentFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              )}
            </div>
            <Check className="h-5 w-5 text-green-500" />
          </div>
          {onRemove && !disabled && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onRemove}
              className="text-destructive hover:text-destructive"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}

      {(error || uploadError) && (
        <p className="text-sm text-destructive">{error || uploadError}</p>
      )}
    </div>
  )
}
