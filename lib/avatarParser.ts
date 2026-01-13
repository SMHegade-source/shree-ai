import { IAvatarAttributes } from './models/Avatar';

// Keywords to Attribute mapping
// Very basic keyword spotting for demonstration

export function parseAvatarDescription(text: string): IAvatarAttributes {
    const lowerText = text.toLowerCase();

    // Default Attributes
    const attributes: IAvatarAttributes = {
        color: '#ffccaa', // default skin
        height: 1,
        build: 1,
        headSize: 1,
        topColor: '#3b82f6', // blue-500
        bottomColor: '#1f2937' // gray-800
    };

    // Color parsing (Skin)
    if (lowerText.includes('red skin')) attributes.color = '#ef4444';
    else if (lowerText.includes('blue skin')) attributes.color = '#3b82f6';
    else if (lowerText.includes('green skin')) attributes.color = '#22c55e';
    else if (lowerText.includes('pale')) attributes.color = '#fef3c7';
    else if (lowerText.includes('dark')) attributes.color = '#5d4037';

    // Clothing Colors
    if (lowerText.includes('red shirt')) attributes.topColor = '#ef4444';
    if (lowerText.includes('green shirt')) attributes.topColor = '#22c55e';
    if (lowerText.includes('black shirt')) attributes.topColor = '#000000';
    if (lowerText.includes('white shirt')) attributes.topColor = '#ffffff';

    if (lowerText.includes('blue pants')) attributes.bottomColor = '#3b82f6';
    if (lowerText.includes('jeans')) attributes.bottomColor = '#1d4ed8';
    if (lowerText.includes('khaki')) attributes.bottomColor = '#d4d4d4';

    // Size / Height
    if (lowerText.includes('tall')) attributes.height = 1.3;
    if (lowerText.includes('short')) attributes.height = 0.8;
    if (lowerText.includes('giant')) attributes.height = 1.6;

    // Build
    if (lowerText.includes('thin') || lowerText.includes('skinny')) attributes.build = 0.7;
    if (lowerText.includes('fat') || lowerText.includes('chubby') || lowerText.includes('heavy')) attributes.build = 1.3;
    if (lowerText.includes('muscular') || lowerText.includes('strong')) attributes.build = 1.2;

    // Head
    if (lowerText.includes('big head')) attributes.headSize = 1.5;
    if (lowerText.includes('small head')) attributes.headSize = 0.7;

    return attributes;
}

export type ActionType = 'idle' | 'dance' | 'sing' | 'cry' | 'wave';

export function parseAction(text: string): ActionType {
    const t = text.toLowerCase();
    if (t.includes('dance')) return 'dance';
    if (t.includes('sing')) return 'sing';
    if (t.includes('cry') || t.includes('crying')) return 'cry';
    if (t.includes('wave') || t.includes('hello')) return 'wave';
    return 'idle';
}
