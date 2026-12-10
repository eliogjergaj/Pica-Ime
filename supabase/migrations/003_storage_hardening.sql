-- PICA IME – migration 003 (optional hardening, safe to run again)
-- Lets the photo bucket accept only images up to 5 MB. The admin panel already resizes photos
-- in the browser (max 1600 px WebP/JPEG, usually < 400 KB), so normal use is unaffected.
update storage.buckets
set file_size_limit = 5 * 1024 * 1024,
    allowed_mime_types = array['image/webp', 'image/jpeg', 'image/png']
where id = 'menu-images';
