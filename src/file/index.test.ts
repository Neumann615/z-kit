import { describe, it, expect } from 'vitest'
import { 
  formatFileSize, 
  getFileExtension, 
  getMimeType, 
  isImage, 
  isVideo, 
  isAudio, 
  isDocument, 
  isArchive,
  base64ToBlob,
  base64ToFile,
  isFileSizeValid,
  isFileTypeValid
} from './index'

describe('file.ts', () => {
  describe('formatFileSize', () => {
    it('should format bytes', () => {
      expect(formatFileSize(0)).toBe('0 B')
      expect(formatFileSize(1023)).toBe('1023 B')
    })

    it('should format KB', () => {
      expect(formatFileSize(1024)).toBe('1 KB')
      expect(formatFileSize(1536)).toBe('1.5 KB')
    })

    it('should format MB', () => {
      expect(formatFileSize(1024 * 1024)).toBe('1 MB')
      expect(formatFileSize(1024 * 1024 * 2.5)).toBe('2.5 MB')
    })

    it('should format GB', () => {
      expect(formatFileSize(1024 * 1024 * 1024)).toBe('1 GB')
    })

    it('should handle decimal places', () => {
      expect(formatFileSize(1536, 1)).toBe('1.5 KB')
      expect(formatFileSize(1536, 0)).toBe('2 KB')
    })
  })

  describe('getFileExtension', () => {
    it('should get extension from filename', () => {
      expect(getFileExtension('image.jpg')).toBe('jpg')
      expect(getFileExtension('document.pdf')).toBe('pdf')
      expect(getFileExtension('archive.zip')).toBe('zip')
    })

    it('should handle uppercase extensions', () => {
      expect(getFileExtension('IMAGE.JPG')).toBe('jpg')
    })

    it('should handle no extension', () => {
      expect(getFileExtension('readme')).toBe('')
      expect(getFileExtension('.gitignore')).toBe('')
    })

    it('should handle empty string', () => {
      expect(getFileExtension('')).toBe('')
    })
  })

  describe('getMimeType', () => {
    it('should get MIME type for images', () => {
      expect(getMimeType('image.jpg')).toBe('image/jpeg')
      expect(getMimeType('photo.png')).toBe('image/png')
      expect(getMimeType('icon.svg')).toBe('image/svg+xml')
    })

    it('should get MIME type for documents', () => {
      expect(getMimeType('document.pdf')).toBe('application/pdf')
      expect(getMimeType('data.json')).toBe('application/json')
      expect(getMimeType('script.js')).toBe('application/javascript')
    })

    it('should get MIME type for videos', () => {
      expect(getMimeType('video.mp4')).toBe('video/mp4')
      expect(getMimeType('movie.webm')).toBe('video/webm')
    })

    it('should return default for unknown types', () => {
      expect(getMimeType('unknown.xyz')).toBe('application/octet-stream')
    })

    it('should accept extension directly', () => {
      expect(getMimeType('jpg')).toBe('image/jpeg')
      expect(getMimeType('pdf')).toBe('application/pdf')
    })
  })

  describe('isImage', () => {
    it('should identify image files', () => {
      expect(isImage('photo.jpg')).toBe(true)
      expect(isImage('picture.png')).toBe(true)
      expect(isImage('icon.svg')).toBe(true)
    })

    it('should identify non-image files', () => {
      expect(isImage('document.pdf')).toBe(false)
      expect(isImage('video.mp4')).toBe(false)
    })

    it('should work with File objects', () => {
      const file = new File(['content'], 'test.jpg', { type: 'image/jpeg' })
      expect(isImage(file)).toBe(true)
    })
  })

  describe('isVideo', () => {
    it('should identify video files', () => {
      expect(isVideo('movie.mp4')).toBe(true)
      expect(isVideo('clip.webm')).toBe(true)
      expect(isVideo('film.avi')).toBe(true)
    })

    it('should identify non-video files', () => {
      expect(isVideo('document.pdf')).toBe(false)
      expect(isVideo('photo.jpg')).toBe(false)
    })
  })

  describe('isAudio', () => {
    it('should identify audio files', () => {
      expect(isAudio('music.mp3')).toBe(true)
      expect(isAudio('sound.wav')).toBe(true)
      expect(isAudio('track.ogg')).toBe(true)
    })

    it('should identify non-audio files', () => {
      expect(isAudio('document.pdf')).toBe(false)
      expect(isAudio('video.mp4')).toBe(false)
    })
  })

  describe('isDocument', () => {
    it('should identify document files', () => {
      expect(isDocument('document.pdf')).toBe(true)
      expect(isDocument('report.docx')).toBe(true)
      expect(isDocument('data.json')).toBe(true)
    })

    it('should identify non-document files', () => {
      expect(isDocument('photo.jpg')).toBe(false)
      expect(isDocument('video.mp4')).toBe(false)
    })
  })

  describe('isArchive', () => {
    it('should identify archive files', () => {
      expect(isArchive('archive.zip')).toBe(true)
      expect(isArchive('backup.rar')).toBe(true)
      expect(isArchive('data.7z')).toBe(true)
    })

    it('should identify non-archive files', () => {
      expect(isArchive('document.pdf')).toBe(false)
      expect(isArchive('photo.jpg')).toBe(false)
    })
  })

  describe('base64ToBlob', () => {
    it('should convert base64 to blob', () => {
      const base64 = 'data:text/plain;base64,SGVsbG8gV29ybGQh'
      const blob = base64ToBlob(base64)
      
      expect(blob instanceof Blob).toBe(true)
      expect(blob.type).toBe('text/plain')
    })

    it('should handle missing mime type', () => {
      const base64 = 'SGVsbG8gV29ybGQh'
      const blob = base64ToBlob(`data:;base64,${base64}`)
      
      expect(blob.type).toBe('application/octet-stream')
    })
  })

  describe('base64ToFile', () => {
    it('should convert base64 to file', () => {
      const base64 = 'data:text/plain;base64,SGVsbG8gV29ybGQh'
      const file = base64ToFile(base64, 'hello.txt')
      
      expect(file instanceof File).toBe(true)
      expect(file.name).toBe('hello.txt')
      expect(file.type).toBe('text/plain')
    })
  })

  describe('isFileSizeValid', () => {
    it('should validate file size', () => {
      const file = new File(['content'], 'test.txt', { type: 'text/plain' })
      expect(isFileSizeValid(file, 100)).toBe(true)
      expect(isFileSizeValid(file, 5)).toBe(false)
    })
  })

  describe('isFileTypeValid', () => {
    it('should validate file type by extension', () => {
      const file = new File(['content'], 'image.jpg', { type: 'image/jpeg' })
      expect(isFileTypeValid(file, ['jpg', 'png'])).toBe(true)
      expect(isFileTypeValid(file, ['pdf', 'doc'])).toBe(false)
    })

    it('should validate file type by MIME type', () => {
      const file = new File(['content'], 'image.jpg', { type: 'image/jpeg' })
      expect(isFileTypeValid(file, ['image/jpeg', 'image/png'])).toBe(true)
      expect(isFileTypeValid(file, ['application/pdf'])).toBe(false)
    })

    it('should accept wildcard', () => {
      const file = new File(['content'], 'test.txt', { type: 'text/plain' })
      expect(isFileTypeValid(file, ['*'])).toBe(true)
    })
  })
})