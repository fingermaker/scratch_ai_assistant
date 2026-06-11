import {spriteUpload} from '../../../src/lib/file-uploader';

describe('file-uploader', () => {
    test('accepts Scratch sprite MIME types for sprite uploads', () => {
        const fileData = new Uint8Array([80, 75, 3, 4]).buffer;
        const handleSprite = jest.fn();
        const handleError = jest.fn();

        [
            'application/x.scratch.sprite2',
            'application/x.scratch.sprite3',
            'application/octet-stream',
            'application/x-zip-compressed'
        ].forEach(fileType => {
            spriteUpload(fileData, fileType, 'Sprite', null, handleSprite, handleError);
        });

        expect(handleError).not.toHaveBeenCalled();
        expect(handleSprite).toHaveBeenCalledTimes(4);
        handleSprite.mock.calls.forEach(call => {
            expect(call[0]).toBeInstanceOf(Uint8Array);
            expect(Array.from(call[0])).toEqual([80, 75, 3, 4]);
        });
    });
});
