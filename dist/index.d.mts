import mongoose, { Document } from 'mongoose';

type ItemType = 'background' | 'frame' | 'role' | 'consumable' | 'lootbox' | 'material' | 'key';
type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
interface IItemRecipe {
    itemId: string;
    amount: number;
}
interface IItemLimit {
    type: 'personal' | 'global';
    amount: number;
    period: 'daily' | 'weekly';
}
interface IItemDefinition {
    id: string;
    name: string;
    description: string;
    lore?: string;
    price: number;
    sellPrice: number;
    type: ItemType;
    rarity: ItemRarity;
    icon: string;
    emoji: string;
    craftable: boolean;
    recipe?: IItemRecipe[];
    roleId?: string;
    buyLimit?: IItemLimit;
}
declare const ITEMS: Record<string, IItemDefinition>;

interface ILootReward {
    type: 'item' | 'currency';
    itemId?: string;
    minAmount: number;
    maxAmount: number;
    chance: number;
}
declare const LOOT_TABLES: Record<string, ILootReward[]>;

declare const Article: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    slug: string;
    title: string;
    description: string;
    content: string;
    attachments: mongoose.Types.DocumentArray<{
        name?: string;
        path?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string;
        path?: string;
    }, {}, {}> & {
        name?: string;
        path?: string;
    }>;
    category: "guides" | "bees" | "items" | "mechanics" | "server";
    icon: string;
    author: string;
    views: number;
    isPublished: any;
    reactionsFire: number;
    reactionsHelpful: number;
    tags: string[];
    image?: string;
    gallery?: string[];
    previousSlugs?: string[];
    discordSource?: any;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    slug: string;
    title: string;
    description: string;
    content: string;
    attachments: mongoose.Types.DocumentArray<{
        name?: string;
        path?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string;
        path?: string;
    }, {}, {}> & {
        name?: string;
        path?: string;
    }>;
    category: "guides" | "bees" | "items" | "mechanics" | "server";
    icon: string;
    author: string;
    views: number;
    isPublished: any;
    reactionsFire: number;
    reactionsHelpful: number;
    tags: string[];
    image?: string;
    gallery?: string[];
    previousSlugs?: string[];
    discordSource?: any;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    slug: string;
    title: string;
    description: string;
    content: string;
    attachments: mongoose.Types.DocumentArray<{
        name?: string;
        path?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string;
        path?: string;
    }, {}, {}> & {
        name?: string;
        path?: string;
    }>;
    category: "guides" | "bees" | "items" | "mechanics" | "server";
    icon: string;
    author: string;
    views: number;
    isPublished: any;
    reactionsFire: number;
    reactionsHelpful: number;
    tags: string[];
    image?: string;
    gallery?: string[];
    previousSlugs?: string[];
    discordSource?: any;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    slug: string;
    title: string;
    description: string;
    content: string;
    attachments: mongoose.Types.DocumentArray<{
        name?: string;
        path?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string;
        path?: string;
    }, {}, {}> & {
        name?: string;
        path?: string;
    }>;
    category: "guides" | "bees" | "items" | "mechanics" | "server";
    icon: string;
    author: string;
    views: number;
    isPublished: any;
    reactionsFire: number;
    reactionsHelpful: number;
    tags: string[];
    image?: string;
    gallery?: string[];
    previousSlugs?: string[];
    discordSource?: any;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    slug: string;
    title: string;
    description: string;
    content: string;
    attachments: mongoose.Types.DocumentArray<{
        name?: string;
        path?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string;
        path?: string;
    }, {}, {}> & {
        name?: string;
        path?: string;
    }>;
    category: "guides" | "bees" | "items" | "mechanics" | "server";
    icon: string;
    author: string;
    views: number;
    isPublished: any;
    reactionsFire: number;
    reactionsHelpful: number;
    tags: string[];
    image?: string;
    gallery?: string[];
    previousSlugs?: string[];
    discordSource?: any;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    slug: string;
    title: string;
    description: string;
    content: string;
    attachments: mongoose.Types.DocumentArray<{
        name?: string;
        path?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string;
        path?: string;
    }, {}, {}> & {
        name?: string;
        path?: string;
    }>;
    category: "guides" | "bees" | "items" | "mechanics" | "server";
    icon: string;
    author: string;
    views: number;
    isPublished: any;
    reactionsFire: number;
    reactionsHelpful: number;
    tags: string[];
    image?: string;
    gallery?: string[];
    previousSlugs?: string[];
    discordSource?: any;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    slug: string;
    title: string;
    description: string;
    content: string;
    attachments: mongoose.Types.DocumentArray<{
        name?: string;
        path?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string;
        path?: string;
    }, {}, {}> & {
        name?: string;
        path?: string;
    }>;
    category: "guides" | "bees" | "items" | "mechanics" | "server";
    icon: string;
    author: string;
    views: number;
    isPublished: any;
    reactionsFire: number;
    reactionsHelpful: number;
    tags: string[];
    image?: string;
    gallery?: string[];
    previousSlugs?: string[];
    discordSource?: any;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    slug: string;
    title: string;
    description: string;
    content: string;
    attachments: mongoose.Types.DocumentArray<{
        name?: string;
        path?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string;
        path?: string;
    }, {}, {}> & {
        name?: string;
        path?: string;
    }>;
    category: "guides" | "bees" | "items" | "mechanics" | "server";
    icon: string;
    author: string;
    views: number;
    isPublished: any;
    reactionsFire: number;
    reactionsHelpful: number;
    tags: string[];
    image?: string;
    gallery?: string[];
    previousSlugs?: string[];
    discordSource?: any;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const AuditLog: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    adminId: string;
    adminName: string;
    action: string;
    details: string;
    targetId?: string;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    adminId: string;
    adminName: string;
    action: string;
    details: string;
    targetId?: string;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    adminId: string;
    adminName: string;
    action: string;
    details: string;
    targetId?: string;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    adminId: string;
    adminName: string;
    action: string;
    details: string;
    targetId?: string;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    adminId: string;
    adminName: string;
    action: string;
    details: string;
    targetId?: string;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    adminId: string;
    adminName: string;
    action: string;
    details: string;
    targetId?: string;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    adminId: string;
    adminName: string;
    action: string;
    details: string;
    targetId?: string;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    adminId: string;
    adminName: string;
    action: string;
    details: string;
    targetId?: string;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const AwardCategory: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    createdAt: NativeDate;
    title: string;
    description: string;
    icon: string;
    guildId: string;
    order: number;
    unlockDay: number;
    nominees: mongoose.Types.DocumentArray<{
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, {}, {}> & {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }>;
    group: "server" | "main" | "community";
    ideaAuthorUserId: string;
    ideaAuthorName: string;
    suggestionsOpen: any;
    kind: "person" | "event" | "meme" | "quote" | "pair";
    winnerNomineeId?: string;
    year?: number;
    revealedAt?: NativeDate;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    title: string;
    description: string;
    icon: string;
    guildId: string;
    order: number;
    unlockDay: number;
    nominees: mongoose.Types.DocumentArray<{
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, {}, {}> & {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }>;
    group: "server" | "main" | "community";
    ideaAuthorUserId: string;
    ideaAuthorName: string;
    suggestionsOpen: any;
    kind: "person" | "event" | "meme" | "quote" | "pair";
    winnerNomineeId?: string;
    year?: number;
    revealedAt?: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    title: string;
    description: string;
    icon: string;
    guildId: string;
    order: number;
    unlockDay: number;
    nominees: mongoose.Types.DocumentArray<{
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, {}, {}> & {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }>;
    group: "server" | "main" | "community";
    ideaAuthorUserId: string;
    ideaAuthorName: string;
    suggestionsOpen: any;
    kind: "person" | "event" | "meme" | "quote" | "pair";
    winnerNomineeId?: string;
    year?: number;
    revealedAt?: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    title: string;
    description: string;
    icon: string;
    guildId: string;
    order: number;
    unlockDay: number;
    nominees: mongoose.Types.DocumentArray<{
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, {}, {}> & {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }>;
    group: "server" | "main" | "community";
    ideaAuthorUserId: string;
    ideaAuthorName: string;
    suggestionsOpen: any;
    kind: "person" | "event" | "meme" | "quote" | "pair";
    winnerNomineeId?: string;
    year?: number;
    revealedAt?: NativeDate;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    title: string;
    description: string;
    icon: string;
    guildId: string;
    order: number;
    unlockDay: number;
    nominees: mongoose.Types.DocumentArray<{
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, {}, {}> & {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }>;
    group: "server" | "main" | "community";
    ideaAuthorUserId: string;
    ideaAuthorName: string;
    suggestionsOpen: any;
    kind: "person" | "event" | "meme" | "quote" | "pair";
    winnerNomineeId?: string;
    year?: number;
    revealedAt?: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    title: string;
    description: string;
    icon: string;
    guildId: string;
    order: number;
    unlockDay: number;
    nominees: mongoose.Types.DocumentArray<{
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, {}, {}> & {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }>;
    group: "server" | "main" | "community";
    ideaAuthorUserId: string;
    ideaAuthorName: string;
    suggestionsOpen: any;
    kind: "person" | "event" | "meme" | "quote" | "pair";
    winnerNomineeId?: string;
    year?: number;
    revealedAt?: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    title: string;
    description: string;
    icon: string;
    guildId: string;
    order: number;
    unlockDay: number;
    nominees: mongoose.Types.DocumentArray<{
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, {}, {}> & {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }>;
    group: "server" | "main" | "community";
    ideaAuthorUserId: string;
    ideaAuthorName: string;
    suggestionsOpen: any;
    kind: "person" | "event" | "meme" | "quote" | "pair";
    winnerNomineeId?: string;
    year?: number;
    revealedAt?: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    title: string;
    description: string;
    icon: string;
    guildId: string;
    order: number;
    unlockDay: number;
    nominees: mongoose.Types.DocumentArray<{
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }, {}, {}> & {
        id: string;
        link: string;
        name: string;
        description: string;
        images: string[];
        subtitle: string;
        discordUserId: string;
        imageUrl: string;
        authorName: string;
        authorUserId: string;
        authors: mongoose.Types.DocumentArray<{
            name: string;
            userId: string;
            avatar: string;
        }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
            name: string;
            userId: string;
            avatar: string;
        }, {}, {}> & {
            name: string;
            userId: string;
            avatar: string;
        }>;
    }>;
    group: "server" | "main" | "community";
    ideaAuthorUserId: string;
    ideaAuthorName: string;
    suggestionsOpen: any;
    kind: "person" | "event" | "meme" | "quote" | "pair";
    winnerNomineeId?: string;
    year?: number;
    revealedAt?: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const AwardIdea: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    createdAt: NativeDate;
    title: string;
    description: string;
    userId: string;
    guildId: string;
    year: number;
    username: string;
    supporters: string[];
    supportCount: number;
    status: "pending" | "approved" | "rejected";
    categoryId?: any;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    title: string;
    description: string;
    userId: string;
    guildId: string;
    year: number;
    username: string;
    supporters: string[];
    supportCount: number;
    status: "pending" | "approved" | "rejected";
    categoryId?: any;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    title: string;
    description: string;
    userId: string;
    guildId: string;
    year: number;
    username: string;
    supporters: string[];
    supportCount: number;
    status: "pending" | "approved" | "rejected";
    categoryId?: any;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    title: string;
    description: string;
    userId: string;
    guildId: string;
    year: number;
    username: string;
    supporters: string[];
    supportCount: number;
    status: "pending" | "approved" | "rejected";
    categoryId?: any;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    title: string;
    description: string;
    userId: string;
    guildId: string;
    year: number;
    username: string;
    supporters: string[];
    supportCount: number;
    status: "pending" | "approved" | "rejected";
    categoryId?: any;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    title: string;
    description: string;
    userId: string;
    guildId: string;
    year: number;
    username: string;
    supporters: string[];
    supportCount: number;
    status: "pending" | "approved" | "rejected";
    categoryId?: any;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    title: string;
    description: string;
    userId: string;
    guildId: string;
    year: number;
    username: string;
    supporters: string[];
    supportCount: number;
    status: "pending" | "approved" | "rejected";
    categoryId?: any;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    title: string;
    description: string;
    userId: string;
    guildId: string;
    year: number;
    username: string;
    supporters: string[];
    supportCount: number;
    status: "pending" | "approved" | "rejected";
    categoryId?: any;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const AwardSettings: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    updatedAt: NativeDate;
    guildId: string;
    eventTitle: string;
    eventSubtitle: string;
    votingOpen: any;
    minDaysOnServer: number;
    resultsRevealed: any;
    streamUrl: string;
    autoStage: any;
    ideasOpen: any;
    year?: number;
    startTime?: NativeDate;
    endTime?: NativeDate;
    streamTime?: NativeDate;
    stage?: "hidden" | "teaser" | "nominations" | "voting" | "counting" | "ceremony";
    nominationsStart?: NativeDate;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    updatedAt: NativeDate;
    guildId: string;
    eventTitle: string;
    eventSubtitle: string;
    votingOpen: any;
    minDaysOnServer: number;
    resultsRevealed: any;
    streamUrl: string;
    autoStage: any;
    ideasOpen: any;
    year?: number;
    startTime?: NativeDate;
    endTime?: NativeDate;
    streamTime?: NativeDate;
    stage?: "hidden" | "teaser" | "nominations" | "voting" | "counting" | "ceremony";
    nominationsStart?: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    updatedAt: NativeDate;
    guildId: string;
    eventTitle: string;
    eventSubtitle: string;
    votingOpen: any;
    minDaysOnServer: number;
    resultsRevealed: any;
    streamUrl: string;
    autoStage: any;
    ideasOpen: any;
    year?: number;
    startTime?: NativeDate;
    endTime?: NativeDate;
    streamTime?: NativeDate;
    stage?: "hidden" | "teaser" | "nominations" | "voting" | "counting" | "ceremony";
    nominationsStart?: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    updatedAt: NativeDate;
    guildId: string;
    eventTitle: string;
    eventSubtitle: string;
    votingOpen: any;
    minDaysOnServer: number;
    resultsRevealed: any;
    streamUrl: string;
    autoStage: any;
    ideasOpen: any;
    year?: number;
    startTime?: NativeDate;
    endTime?: NativeDate;
    streamTime?: NativeDate;
    stage?: "hidden" | "teaser" | "nominations" | "voting" | "counting" | "ceremony";
    nominationsStart?: NativeDate;
}, mongoose.Document<unknown, {}, {
    updatedAt: NativeDate;
    guildId: string;
    eventTitle: string;
    eventSubtitle: string;
    votingOpen: any;
    minDaysOnServer: number;
    resultsRevealed: any;
    streamUrl: string;
    autoStage: any;
    ideasOpen: any;
    year?: number;
    startTime?: NativeDate;
    endTime?: NativeDate;
    streamTime?: NativeDate;
    stage?: "hidden" | "teaser" | "nominations" | "voting" | "counting" | "ceremony";
    nominationsStart?: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    updatedAt: NativeDate;
    guildId: string;
    eventTitle: string;
    eventSubtitle: string;
    votingOpen: any;
    minDaysOnServer: number;
    resultsRevealed: any;
    streamUrl: string;
    autoStage: any;
    ideasOpen: any;
    year?: number;
    startTime?: NativeDate;
    endTime?: NativeDate;
    streamTime?: NativeDate;
    stage?: "hidden" | "teaser" | "nominations" | "voting" | "counting" | "ceremony";
    nominationsStart?: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    updatedAt: NativeDate;
    guildId: string;
    eventTitle: string;
    eventSubtitle: string;
    votingOpen: any;
    minDaysOnServer: number;
    resultsRevealed: any;
    streamUrl: string;
    autoStage: any;
    ideasOpen: any;
    year?: number;
    startTime?: NativeDate;
    endTime?: NativeDate;
    streamTime?: NativeDate;
    stage?: "hidden" | "teaser" | "nominations" | "voting" | "counting" | "ceremony";
    nominationsStart?: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    updatedAt: NativeDate;
    guildId: string;
    eventTitle: string;
    eventSubtitle: string;
    votingOpen: any;
    minDaysOnServer: number;
    resultsRevealed: any;
    streamUrl: string;
    autoStage: any;
    ideasOpen: any;
    year?: number;
    startTime?: NativeDate;
    endTime?: NativeDate;
    streamTime?: NativeDate;
    stage?: "hidden" | "teaser" | "nominations" | "voting" | "counting" | "ceremony";
    nominationsStart?: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const AwardSuggestion: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    createdAt: NativeDate;
    link: string;
    guildId: string;
    categoryId: any;
    categoryTitle: string;
    suggestedByUserId: string;
    suggestedByUsername: string;
    candidateName: string;
    candidateDiscordId: string;
    reason: string;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    link: string;
    guildId: string;
    categoryId: any;
    categoryTitle: string;
    suggestedByUserId: string;
    suggestedByUsername: string;
    candidateName: string;
    candidateDiscordId: string;
    reason: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    link: string;
    guildId: string;
    categoryId: any;
    categoryTitle: string;
    suggestedByUserId: string;
    suggestedByUsername: string;
    candidateName: string;
    candidateDiscordId: string;
    reason: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    link: string;
    guildId: string;
    categoryId: any;
    categoryTitle: string;
    suggestedByUserId: string;
    suggestedByUsername: string;
    candidateName: string;
    candidateDiscordId: string;
    reason: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    link: string;
    guildId: string;
    categoryId: any;
    categoryTitle: string;
    suggestedByUserId: string;
    suggestedByUsername: string;
    candidateName: string;
    candidateDiscordId: string;
    reason: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    link: string;
    guildId: string;
    categoryId: any;
    categoryTitle: string;
    suggestedByUserId: string;
    suggestedByUsername: string;
    candidateName: string;
    candidateDiscordId: string;
    reason: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    link: string;
    guildId: string;
    categoryId: any;
    categoryTitle: string;
    suggestedByUserId: string;
    suggestedByUsername: string;
    candidateName: string;
    candidateDiscordId: string;
    reason: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    link: string;
    guildId: string;
    categoryId: any;
    categoryTitle: string;
    suggestedByUserId: string;
    suggestedByUsername: string;
    candidateName: string;
    candidateDiscordId: string;
    reason: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const AwardVote: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    categoryId: any;
    nomineeId: string;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    categoryId: any;
    nomineeId: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    categoryId: any;
    nomineeId: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    categoryId: any;
    nomineeId: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    categoryId: any;
    nomineeId: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    categoryId: any;
    nomineeId: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    categoryId: any;
    nomineeId: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    categoryId: any;
    nomineeId: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

interface IBan extends Document {
    userId: string;
    guildId: string;
    moderatorId: string;
    reason: string;
    expiresAt: Date;
}
declare const Ban: mongoose.Model<IBan, {}, {}, {}, mongoose.Document<unknown, {}, IBan, {}, mongoose.DefaultSchemaOptions> & IBan & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IBan & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

declare const BanAppeal: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    userId: string;
    username: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    banReason: string;
    appealText: string;
    adminComment?: string;
    handledBy?: string;
    handledAt?: NativeDate;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    userId: string;
    username: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    banReason: string;
    appealText: string;
    adminComment?: string;
    handledBy?: string;
    handledAt?: NativeDate;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    userId: string;
    username: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    banReason: string;
    appealText: string;
    adminComment?: string;
    handledBy?: string;
    handledAt?: NativeDate;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    userId: string;
    username: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    banReason: string;
    appealText: string;
    adminComment?: string;
    handledBy?: string;
    handledAt?: NativeDate;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    userId: string;
    username: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    banReason: string;
    appealText: string;
    adminComment?: string;
    handledBy?: string;
    handledAt?: NativeDate;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    userId: string;
    username: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    banReason: string;
    appealText: string;
    adminComment?: string;
    handledBy?: string;
    handledAt?: NativeDate;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    userId: string;
    username: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    banReason: string;
    appealText: string;
    adminComment?: string;
    handledBy?: string;
    handledAt?: NativeDate;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    userId: string;
    username: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    banReason: string;
    appealText: string;
    adminComment?: string;
    handledBy?: string;
    handledAt?: NativeDate;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

type FactionType = 'neon' | 'quantum' | 'iron' | null;
interface IBattlePass extends Document {
    userId: string;
    guildId: string;
    seasonId: string;
    xp: number;
    level: number;
    isPremium: boolean;
    claimedFreeLevels: number[];
    claimedPremiumLevels: number[];
    faction: FactionType;
    seasonCoins: number;
    seasonShopBought: Map<string, number>;
    weekKey?: string | null;
    weekXp?: number;
    prevWeekKey?: string | null;
    prevWeekXp?: number;
}
declare const BattlePass: mongoose.Model<IBattlePass, {}, {}, {}, mongoose.Document<unknown, {}, IBattlePass, {}, mongoose.DefaultSchemaOptions> & IBattlePass & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IBattlePass & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

declare const BssBee: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    name: string;
    imageUrl: string;
    order: number;
    code: string;
    nameRu: string;
    color: "blue" | "red" | "white" | "colorless";
    rarity: "common" | "rare" | "epic" | "legendary" | "mythic" | "event";
    giftedBonus: string;
    roleTag: string;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    name: string;
    imageUrl: string;
    order: number;
    code: string;
    nameRu: string;
    color: "blue" | "red" | "white" | "colorless";
    rarity: "common" | "rare" | "epic" | "legendary" | "mythic" | "event";
    giftedBonus: string;
    roleTag: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    name: string;
    imageUrl: string;
    order: number;
    code: string;
    nameRu: string;
    color: "blue" | "red" | "white" | "colorless";
    rarity: "common" | "rare" | "epic" | "legendary" | "mythic" | "event";
    giftedBonus: string;
    roleTag: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    name: string;
    imageUrl: string;
    order: number;
    code: string;
    nameRu: string;
    color: "blue" | "red" | "white" | "colorless";
    rarity: "common" | "rare" | "epic" | "legendary" | "mythic" | "event";
    giftedBonus: string;
    roleTag: string;
}, mongoose.Document<unknown, {}, {
    name: string;
    imageUrl: string;
    order: number;
    code: string;
    nameRu: string;
    color: "blue" | "red" | "white" | "colorless";
    rarity: "common" | "rare" | "epic" | "legendary" | "mythic" | "event";
    giftedBonus: string;
    roleTag: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    name: string;
    imageUrl: string;
    order: number;
    code: string;
    nameRu: string;
    color: "blue" | "red" | "white" | "colorless";
    rarity: "common" | "rare" | "epic" | "legendary" | "mythic" | "event";
    giftedBonus: string;
    roleTag: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    name: string;
    imageUrl: string;
    order: number;
    code: string;
    nameRu: string;
    color: "blue" | "red" | "white" | "colorless";
    rarity: "common" | "rare" | "epic" | "legendary" | "mythic" | "event";
    giftedBonus: string;
    roleTag: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    name: string;
    imageUrl: string;
    order: number;
    code: string;
    nameRu: string;
    color: "blue" | "red" | "white" | "colorless";
    rarity: "common" | "rare" | "epic" | "legendary" | "mythic" | "event";
    giftedBonus: string;
    roleTag: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const BssValueItem: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    updatedAt: NativeDate;
    name: string;
    category: "vouchers" | "cubs" | "signs" | "stamps" | "stickers" | "hives" | "beequips";
    imageUrl: string;
    order: number;
    nameRu: string;
    itemId: string;
    stackBoost: string;
    valueSigns: number;
    demand: "high" | "mid" | "low";
    trend: "rising" | "stable" | "falling";
    updatedBy: string;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    updatedAt: NativeDate;
    name: string;
    category: "vouchers" | "cubs" | "signs" | "stamps" | "stickers" | "hives" | "beequips";
    imageUrl: string;
    order: number;
    nameRu: string;
    itemId: string;
    stackBoost: string;
    valueSigns: number;
    demand: "high" | "mid" | "low";
    trend: "rising" | "stable" | "falling";
    updatedBy: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    updatedAt: NativeDate;
    name: string;
    category: "vouchers" | "cubs" | "signs" | "stamps" | "stickers" | "hives" | "beequips";
    imageUrl: string;
    order: number;
    nameRu: string;
    itemId: string;
    stackBoost: string;
    valueSigns: number;
    demand: "high" | "mid" | "low";
    trend: "rising" | "stable" | "falling";
    updatedBy: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    updatedAt: NativeDate;
    name: string;
    category: "vouchers" | "cubs" | "signs" | "stamps" | "stickers" | "hives" | "beequips";
    imageUrl: string;
    order: number;
    nameRu: string;
    itemId: string;
    stackBoost: string;
    valueSigns: number;
    demand: "high" | "mid" | "low";
    trend: "rising" | "stable" | "falling";
    updatedBy: string;
}, mongoose.Document<unknown, {}, {
    updatedAt: NativeDate;
    name: string;
    category: "vouchers" | "cubs" | "signs" | "stamps" | "stickers" | "hives" | "beequips";
    imageUrl: string;
    order: number;
    nameRu: string;
    itemId: string;
    stackBoost: string;
    valueSigns: number;
    demand: "high" | "mid" | "low";
    trend: "rising" | "stable" | "falling";
    updatedBy: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    updatedAt: NativeDate;
    name: string;
    category: "vouchers" | "cubs" | "signs" | "stamps" | "stickers" | "hives" | "beequips";
    imageUrl: string;
    order: number;
    nameRu: string;
    itemId: string;
    stackBoost: string;
    valueSigns: number;
    demand: "high" | "mid" | "low";
    trend: "rising" | "stable" | "falling";
    updatedBy: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    updatedAt: NativeDate;
    name: string;
    category: "vouchers" | "cubs" | "signs" | "stamps" | "stickers" | "hives" | "beequips";
    imageUrl: string;
    order: number;
    nameRu: string;
    itemId: string;
    stackBoost: string;
    valueSigns: number;
    demand: "high" | "mid" | "low";
    trend: "rising" | "stable" | "falling";
    updatedBy: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    updatedAt: NativeDate;
    name: string;
    category: "vouchers" | "cubs" | "signs" | "stamps" | "stickers" | "hives" | "beequips";
    imageUrl: string;
    order: number;
    nameRu: string;
    itemId: string;
    stackBoost: string;
    valueSigns: number;
    demand: "high" | "mid" | "low";
    trend: "rising" | "stable" | "falling";
    updatedBy: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

interface ICustomRole extends Document {
    userId: string;
    guildId: string;
    roleId: string;
    expiresAt: Date;
    warnedExpiring?: boolean;
}
declare const CustomRole: mongoose.Model<ICustomRole, {}, {}, {}, mongoose.Document<unknown, {}, ICustomRole, {}, mongoose.DefaultSchemaOptions> & ICustomRole & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ICustomRole & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

interface IDeposit extends Document {
    depositId: string;
    userId: string;
    guildId: string;
    amount: number;
    planId: string;
    createdAt: Date;
    endTime: Date;
    maturityNotified: boolean;
    insured: boolean;
    reinvested: boolean;
}
declare const Deposit: mongoose.Model<IDeposit, {}, {}, {}, mongoose.Document<unknown, {}, IDeposit, {}, mongoose.DefaultSchemaOptions> & IDeposit & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IDeposit & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

interface IGiveaway extends Document {
    messageId: string;
    channelId: string;
    guildId: string;
    hostId?: string;
    title: string;
    description: string;
    prize: string;
    winnersCount: number;
    endTime: Date;
    participants: string[];
    forcedWinners: string[];
    winners: string[];
    previousWinners: string[];
    ended: boolean;
    requiredRoleId: string | null;
    rewardItemId: string | null;
    rewardStars: number;
    minMessages: number;
}
declare const Giveaway: mongoose.Model<IGiveaway, {}, {}, {}, mongoose.Document<unknown, {}, IGiveaway, {}, mongoose.DefaultSchemaOptions> & IGiveaway & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IGiveaway & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

interface IActiveServerEvent {
    type: 'xp_boost' | 'work_boost' | null;
    multiplier: number;
    expiresAt: Date | null;
}
interface IAiModerationSettings {
    enabled: boolean;
    mode: 'assist' | 'hybrid' | 'strict';
    sensitivity: 'low' | 'balanced' | 'high';
    antiRaidEnabled: boolean;
    flagReportEnabled: boolean;
    autoMuteDurationMinutes: number;
    ignoredChannelIds: string[];
    ignoredRoleIds: string[];
    reportChannelId?: string | null;
    coverage: 'suspicious' | 'all';
    linksEnabled: boolean;
    helpEnabled: boolean;
    autoRules: string[];
    graveOnlyRules: string[];
    noCheatTalkIds: string[];
    notes: string[];
    allowedGuildIds: string[];
}
interface IGuildSettings extends Document {
    guildId: string;
    prefix: string;
    muteRoleId: string | null;
    moderatorRoleIds: string[];
    supporterRoleId: string | null;
    goldplayerRoleId: string | null;
    finalbossRoleId: string | null;
    vipRoleId: string | null;
    verifyRoleId: string | null;
    raidThreshold: number;
    raidMinAccountDays: number;
    raidModeUntil: Date | null;
    auditChannelId?: string | null;
    globalShopLimits: Map<string, {
        amountBought: number;
        resetAt: Date;
    }>;
    activeServerEvent?: IActiveServerEvent;
    aiModeration: IAiModerationSettings;
}
declare const GuildSettings: mongoose.Model<IGuildSettings, {}, {}, {}, mongoose.Document<unknown, {}, IGuildSettings, {}, mongoose.DefaultSchemaOptions> & IGuildSettings & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IGuildSettings & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

interface IAdoptedChild {
    userId: string;
    adoptedAt: Date;
}
interface IMarriage extends Document {
    guildId: string;
    partner1Id: string;
    partner2Id: string;
    marriedAt: Date;
    familyBalance: number;
    lovePoints: number;
    level: number;
    lastDateAt?: Date | null;
    homeTier: number;
    children: IAdoptedChild[];
    lastAllowanceAt?: Date | null;
    goalClaimedWeek?: string | null;
}
declare const Marriage: mongoose.Model<IMarriage, {}, {}, {}, mongoose.Document<unknown, {}, IMarriage, {}, mongoose.DefaultSchemaOptions> & IMarriage & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IMarriage & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

interface IModActionLog extends Document {
    moderatorId: string;
    guildId: string;
    actionType: string;
    targetId: string;
    date: Date;
}
declare const ModActionLog: mongoose.Model<IModActionLog, {}, {}, {}, mongoose.Document<unknown, {}, IModActionLog, {}, mongoose.DefaultSchemaOptions> & IModActionLog & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IModActionLog & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

interface IMute extends Document {
    userId: string;
    guildId: string;
    moderatorId: string;
    reason: string;
    expiresAt: Date | null;
    hasAppealed: boolean;
}
declare const Mute: mongoose.Model<IMute, {}, {}, {}, mongoose.Document<unknown, {}, IMute, {}, mongoose.DefaultSchemaOptions> & IMute & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IMute & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

declare const Notification: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    createdAt: NativeDate;
    type: "INFO" | "SUCCESS" | "WARNING" | "ERROR";
    message: string;
    read: any;
    userId: string;
    link?: string;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    type: "INFO" | "SUCCESS" | "WARNING" | "ERROR";
    message: string;
    read: any;
    userId: string;
    link?: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    type: "INFO" | "SUCCESS" | "WARNING" | "ERROR";
    message: string;
    read: any;
    userId: string;
    link?: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    type: "INFO" | "SUCCESS" | "WARNING" | "ERROR";
    message: string;
    read: any;
    userId: string;
    link?: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    type: "INFO" | "SUCCESS" | "WARNING" | "ERROR";
    message: string;
    read: any;
    userId: string;
    link?: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    type: "INFO" | "SUCCESS" | "WARNING" | "ERROR";
    message: string;
    read: any;
    userId: string;
    link?: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    type: "INFO" | "SUCCESS" | "WARNING" | "ERROR";
    message: string;
    read: any;
    userId: string;
    link?: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    type: "INFO" | "SUCCESS" | "WARNING" | "ERROR";
    message: string;
    read: any;
    userId: string;
    link?: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const RecruitmentApplication: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    createdAt: NativeDate;
    guildId: string;
    username: string;
    status: "PENDING" | "REJECTED" | "INTERVIEW" | "ACCEPTED" | "WITHDRAWN";
    notes: mongoose.Types.DocumentArray<{
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, {}, {}> & {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }>;
    formId: any;
    formTitle: string;
    targetStaffRole: string;
    isAuthenticated: any;
    discordContact: string;
    answers: mongoose.Types.DocumentArray<{
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, {}, {}> & {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }>;
    reviewComment: string;
    history: mongoose.Types.DocumentArray<{
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, {}, {}> & {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }>;
    userId?: string;
    avatar?: string;
    userStatsSnapshot?: any;
    reviewedBy?: any;
    reviewedAt?: NativeDate;
    withdrawnAt?: NativeDate;
    interviewAt?: NativeDate;
    interviewBy?: any;
    interviewRemindedAt?: NativeDate;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    guildId: string;
    username: string;
    status: "PENDING" | "REJECTED" | "INTERVIEW" | "ACCEPTED" | "WITHDRAWN";
    notes: mongoose.Types.DocumentArray<{
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, {}, {}> & {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }>;
    formId: any;
    formTitle: string;
    targetStaffRole: string;
    isAuthenticated: any;
    discordContact: string;
    answers: mongoose.Types.DocumentArray<{
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, {}, {}> & {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }>;
    reviewComment: string;
    history: mongoose.Types.DocumentArray<{
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, {}, {}> & {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }>;
    userId?: string;
    avatar?: string;
    userStatsSnapshot?: any;
    reviewedBy?: any;
    reviewedAt?: NativeDate;
    withdrawnAt?: NativeDate;
    interviewAt?: NativeDate;
    interviewBy?: any;
    interviewRemindedAt?: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    guildId: string;
    username: string;
    status: "PENDING" | "REJECTED" | "INTERVIEW" | "ACCEPTED" | "WITHDRAWN";
    notes: mongoose.Types.DocumentArray<{
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, {}, {}> & {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }>;
    formId: any;
    formTitle: string;
    targetStaffRole: string;
    isAuthenticated: any;
    discordContact: string;
    answers: mongoose.Types.DocumentArray<{
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, {}, {}> & {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }>;
    reviewComment: string;
    history: mongoose.Types.DocumentArray<{
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, {}, {}> & {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }>;
    userId?: string;
    avatar?: string;
    userStatsSnapshot?: any;
    reviewedBy?: any;
    reviewedAt?: NativeDate;
    withdrawnAt?: NativeDate;
    interviewAt?: NativeDate;
    interviewBy?: any;
    interviewRemindedAt?: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    guildId: string;
    username: string;
    status: "PENDING" | "REJECTED" | "INTERVIEW" | "ACCEPTED" | "WITHDRAWN";
    notes: mongoose.Types.DocumentArray<{
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, {}, {}> & {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }>;
    formId: any;
    formTitle: string;
    targetStaffRole: string;
    isAuthenticated: any;
    discordContact: string;
    answers: mongoose.Types.DocumentArray<{
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, {}, {}> & {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }>;
    reviewComment: string;
    history: mongoose.Types.DocumentArray<{
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, {}, {}> & {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }>;
    userId?: string;
    avatar?: string;
    userStatsSnapshot?: any;
    reviewedBy?: any;
    reviewedAt?: NativeDate;
    withdrawnAt?: NativeDate;
    interviewAt?: NativeDate;
    interviewBy?: any;
    interviewRemindedAt?: NativeDate;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    guildId: string;
    username: string;
    status: "PENDING" | "REJECTED" | "INTERVIEW" | "ACCEPTED" | "WITHDRAWN";
    notes: mongoose.Types.DocumentArray<{
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, {}, {}> & {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }>;
    formId: any;
    formTitle: string;
    targetStaffRole: string;
    isAuthenticated: any;
    discordContact: string;
    answers: mongoose.Types.DocumentArray<{
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, {}, {}> & {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }>;
    reviewComment: string;
    history: mongoose.Types.DocumentArray<{
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, {}, {}> & {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }>;
    userId?: string;
    avatar?: string;
    userStatsSnapshot?: any;
    reviewedBy?: any;
    reviewedAt?: NativeDate;
    withdrawnAt?: NativeDate;
    interviewAt?: NativeDate;
    interviewBy?: any;
    interviewRemindedAt?: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    guildId: string;
    username: string;
    status: "PENDING" | "REJECTED" | "INTERVIEW" | "ACCEPTED" | "WITHDRAWN";
    notes: mongoose.Types.DocumentArray<{
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, {}, {}> & {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }>;
    formId: any;
    formTitle: string;
    targetStaffRole: string;
    isAuthenticated: any;
    discordContact: string;
    answers: mongoose.Types.DocumentArray<{
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, {}, {}> & {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }>;
    reviewComment: string;
    history: mongoose.Types.DocumentArray<{
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, {}, {}> & {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }>;
    userId?: string;
    avatar?: string;
    userStatsSnapshot?: any;
    reviewedBy?: any;
    reviewedAt?: NativeDate;
    withdrawnAt?: NativeDate;
    interviewAt?: NativeDate;
    interviewBy?: any;
    interviewRemindedAt?: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    guildId: string;
    username: string;
    status: "PENDING" | "REJECTED" | "INTERVIEW" | "ACCEPTED" | "WITHDRAWN";
    notes: mongoose.Types.DocumentArray<{
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, {}, {}> & {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }>;
    formId: any;
    formTitle: string;
    targetStaffRole: string;
    isAuthenticated: any;
    discordContact: string;
    answers: mongoose.Types.DocumentArray<{
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, {}, {}> & {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }>;
    reviewComment: string;
    history: mongoose.Types.DocumentArray<{
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, {}, {}> & {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }>;
    userId?: string;
    avatar?: string;
    userStatsSnapshot?: any;
    reviewedBy?: any;
    reviewedAt?: NativeDate;
    withdrawnAt?: NativeDate;
    interviewAt?: NativeDate;
    interviewBy?: any;
    interviewRemindedAt?: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    guildId: string;
    username: string;
    status: "PENDING" | "REJECTED" | "INTERVIEW" | "ACCEPTED" | "WITHDRAWN";
    notes: mongoose.Types.DocumentArray<{
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }, {}, {}> & {
        at: NativeDate;
        text: string;
        byId: string;
        byName: string;
        byRole: string;
        vote: "for" | "against" | "none";
    }>;
    formId: any;
    formTitle: string;
    targetStaffRole: string;
    isAuthenticated: any;
    discordContact: string;
    answers: mongoose.Types.DocumentArray<{
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }, {}, {}> & {
        value: string;
        questionId: string;
        questionLabel: string;
        images?: string[];
    }>;
    reviewComment: string;
    history: mongoose.Types.DocumentArray<{
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }, {}, {}> & {
        at: NativeDate;
        comment: string;
        status: string;
        byName: string;
        byId?: string;
    }>;
    userId?: string;
    avatar?: string;
    userStatsSnapshot?: any;
    reviewedBy?: any;
    reviewedAt?: NativeDate;
    withdrawnAt?: NativeDate;
    interviewAt?: NativeDate;
    interviewBy?: any;
    interviewRemindedAt?: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const RecruitmentForm: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
    slug: string;
    title: string;
    icon: string;
    guildId: string;
    minDaysOnServer: number;
    minMessages: number;
    targetStaffRole: string;
    shortDescription: string;
    requirements: string[];
    duties: string[];
    perks: string[];
    faq: mongoose.Types.DocumentArray<{
        q: string;
        a: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        q: string;
        a: string;
    }, {}, {}> & {
        q: string;
        a: string;
    }>;
    responseDays: number;
    hasInterview: any;
    showStrip: any;
    accentColor: string;
    isOpen: any;
    maxSlots: number;
    requireAuth: any;
    cooldownDays: number;
    reviewerRoles: string[];
    questions: mongoose.Types.DocumentArray<{
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, {}, {}> & {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }>;
    createdBy: string;
    archivedAt?: NativeDate;
    deadline?: NativeDate;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    slug: string;
    title: string;
    icon: string;
    guildId: string;
    minDaysOnServer: number;
    minMessages: number;
    targetStaffRole: string;
    shortDescription: string;
    requirements: string[];
    duties: string[];
    perks: string[];
    faq: mongoose.Types.DocumentArray<{
        q: string;
        a: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        q: string;
        a: string;
    }, {}, {}> & {
        q: string;
        a: string;
    }>;
    responseDays: number;
    hasInterview: any;
    showStrip: any;
    accentColor: string;
    isOpen: any;
    maxSlots: number;
    requireAuth: any;
    cooldownDays: number;
    reviewerRoles: string[];
    questions: mongoose.Types.DocumentArray<{
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, {}, {}> & {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }>;
    createdBy: string;
    archivedAt?: NativeDate;
    deadline?: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
    slug: string;
    title: string;
    icon: string;
    guildId: string;
    minDaysOnServer: number;
    minMessages: number;
    targetStaffRole: string;
    shortDescription: string;
    requirements: string[];
    duties: string[];
    perks: string[];
    faq: mongoose.Types.DocumentArray<{
        q: string;
        a: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        q: string;
        a: string;
    }, {}, {}> & {
        q: string;
        a: string;
    }>;
    responseDays: number;
    hasInterview: any;
    showStrip: any;
    accentColor: string;
    isOpen: any;
    maxSlots: number;
    requireAuth: any;
    cooldownDays: number;
    reviewerRoles: string[];
    questions: mongoose.Types.DocumentArray<{
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, {}, {}> & {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }>;
    createdBy: string;
    archivedAt?: NativeDate;
    deadline?: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    slug: string;
    title: string;
    icon: string;
    guildId: string;
    minDaysOnServer: number;
    minMessages: number;
    targetStaffRole: string;
    shortDescription: string;
    requirements: string[];
    duties: string[];
    perks: string[];
    faq: mongoose.Types.DocumentArray<{
        q: string;
        a: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        q: string;
        a: string;
    }, {}, {}> & {
        q: string;
        a: string;
    }>;
    responseDays: number;
    hasInterview: any;
    showStrip: any;
    accentColor: string;
    isOpen: any;
    maxSlots: number;
    requireAuth: any;
    cooldownDays: number;
    reviewerRoles: string[];
    questions: mongoose.Types.DocumentArray<{
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, {}, {}> & {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }>;
    createdBy: string;
    archivedAt?: NativeDate;
    deadline?: NativeDate;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    slug: string;
    title: string;
    icon: string;
    guildId: string;
    minDaysOnServer: number;
    minMessages: number;
    targetStaffRole: string;
    shortDescription: string;
    requirements: string[];
    duties: string[];
    perks: string[];
    faq: mongoose.Types.DocumentArray<{
        q: string;
        a: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        q: string;
        a: string;
    }, {}, {}> & {
        q: string;
        a: string;
    }>;
    responseDays: number;
    hasInterview: any;
    showStrip: any;
    accentColor: string;
    isOpen: any;
    maxSlots: number;
    requireAuth: any;
    cooldownDays: number;
    reviewerRoles: string[];
    questions: mongoose.Types.DocumentArray<{
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, {}, {}> & {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }>;
    createdBy: string;
    archivedAt?: NativeDate;
    deadline?: NativeDate;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
    slug: string;
    title: string;
    icon: string;
    guildId: string;
    minDaysOnServer: number;
    minMessages: number;
    targetStaffRole: string;
    shortDescription: string;
    requirements: string[];
    duties: string[];
    perks: string[];
    faq: mongoose.Types.DocumentArray<{
        q: string;
        a: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        q: string;
        a: string;
    }, {}, {}> & {
        q: string;
        a: string;
    }>;
    responseDays: number;
    hasInterview: any;
    showStrip: any;
    accentColor: string;
    isOpen: any;
    maxSlots: number;
    requireAuth: any;
    cooldownDays: number;
    reviewerRoles: string[];
    questions: mongoose.Types.DocumentArray<{
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, {}, {}> & {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }>;
    createdBy: string;
    archivedAt?: NativeDate;
    deadline?: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
    slug: string;
    title: string;
    icon: string;
    guildId: string;
    minDaysOnServer: number;
    minMessages: number;
    targetStaffRole: string;
    shortDescription: string;
    requirements: string[];
    duties: string[];
    perks: string[];
    faq: mongoose.Types.DocumentArray<{
        q: string;
        a: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        q: string;
        a: string;
    }, {}, {}> & {
        q: string;
        a: string;
    }>;
    responseDays: number;
    hasInterview: any;
    showStrip: any;
    accentColor: string;
    isOpen: any;
    maxSlots: number;
    requireAuth: any;
    cooldownDays: number;
    reviewerRoles: string[];
    questions: mongoose.Types.DocumentArray<{
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, {}, {}> & {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }>;
    createdBy: string;
    archivedAt?: NativeDate;
    deadline?: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    updatedAt: NativeDate;
    slug: string;
    title: string;
    icon: string;
    guildId: string;
    minDaysOnServer: number;
    minMessages: number;
    targetStaffRole: string;
    shortDescription: string;
    requirements: string[];
    duties: string[];
    perks: string[];
    faq: mongoose.Types.DocumentArray<{
        q: string;
        a: string;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        q: string;
        a: string;
    }, {}, {}> & {
        q: string;
        a: string;
    }>;
    responseDays: number;
    hasInterview: any;
    showStrip: any;
    accentColor: string;
    isOpen: any;
    maxSlots: number;
    requireAuth: any;
    cooldownDays: number;
    reviewerRoles: string[];
    questions: mongoose.Types.DocumentArray<{
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }, {}, {}> & {
        id: string;
        type: "number" | "images" | "select" | "short_text" | "paragraph" | "checkbox";
        required: any;
        minLength: number;
        maxLength: number;
        label: string;
        placeholder: string;
        options: string[];
        allowImages: any;
    }>;
    createdBy: string;
    archivedAt?: NativeDate;
    deadline?: NativeDate;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

type FactionKey = 'neon' | 'quantum' | 'iron';
type FactionPerkType = 'shop_discount' | 'bp_xp_boost' | 'casino_cashback' | 'work_boost' | 'msg_stars_boost' | 'voice_stars_boost';
interface IFactionConfig {
    name: string;
    emoji: string;
    color: number;
    description: string;
    perkType: FactionPerkType;
    perkValue: number;
}
interface ISeasonReward {
    level: number;
    type: 'item' | 'stars' | 'title';
    amount: number;
    itemId?: string | null;
    title?: string | null;
}
interface ISeasonShopOffer {
    id: string;
    kind: 'item' | 'stars' | 'title';
    itemId?: string | null;
    title?: string | null;
    amount: number;
    price: number;
    limit: number;
}
interface ISeasonShop {
    enabled: boolean;
    title: string;
    emoji: string;
    forms: string[];
    offers: ISeasonShopOffer[];
}
interface ISeason extends Document {
    seasonId: number;
    name: string;
    description: string;
    startDate: Date;
    endDate: Date;
    themeColor: string;
    isActive: boolean;
    freeRewards: ISeasonReward[];
    premiumRewards: ISeasonReward[];
    announcementChannelId: string | null;
    rewardPreset?: string;
    shop?: ISeasonShop;
    factions: {
        neon: IFactionConfig;
        quantum: IFactionConfig;
        iron: IFactionConfig;
    };
}
declare const PERK_TEMPLATES: Record<FactionPerkType, string>;
declare function perkLabel(type: FactionPerkType, val: number): string;
declare const PERK_LABELS: Record<FactionPerkType, (val: number) => string>;
declare const DEFAULT_FACTIONS: Record<FactionKey, IFactionConfig>;
declare function getSeasonFactions(season?: any): Record<FactionKey, IFactionConfig>;
declare const BP_CATCHUP: {
    fromProgress: number;
    belowLevel: number;
    bonus: number;
};
declare function catchUpStartsAt(season: {
    startDate: Date;
    endDate: Date;
}): Date;
declare function catchUpBonus(season: {
    startDate: Date;
    endDate: Date;
}, level: number, now?: Date): number;
declare const FACTION_WEEK: {
    minXp: number;
    stars: number;
    items: {
        itemId: string;
        amount: number;
    }[];
};
declare function weekKeyUtc(d?: Date): string;
declare const FACTION_UNDERDOG_BONUS = 0.1;
declare function pickUnderdog(scores: Record<FactionKey, number>): FactionKey | null;
declare function getTotalSeasonXP(level: number, currentXp: number): number;
declare const Season: mongoose.Model<ISeason, {}, {}, {}, mongoose.Document<unknown, {}, ISeason, {}, mongoose.DefaultSchemaOptions> & ISeason & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ISeason & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;
declare function getActiveSeasonCached(): Promise<ISeason | null>;
declare function getSeasonRewardSources(itemId: string): Promise<string[]>;

declare const StaffBlacklist: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    reason: string;
    avatar?: string;
    expiresAt?: NativeDate;
    addedBy?: any;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    reason: string;
    avatar?: string;
    expiresAt?: NativeDate;
    addedBy?: any;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    reason: string;
    avatar?: string;
    expiresAt?: NativeDate;
    addedBy?: any;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    reason: string;
    avatar?: string;
    expiresAt?: NativeDate;
    addedBy?: any;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    reason: string;
    avatar?: string;
    expiresAt?: NativeDate;
    addedBy?: any;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    reason: string;
    avatar?: string;
    expiresAt?: NativeDate;
    addedBy?: any;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    reason: string;
    avatar?: string;
    expiresAt?: NativeDate;
    addedBy?: any;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    userId: string;
    guildId: string;
    username: string;
    reason: string;
    avatar?: string;
    expiresAt?: NativeDate;
    addedBy?: any;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const StaffDossier: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    updatedAt: NativeDate;
    userId: string;
    guildId: string;
    history: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, {}, {}> & {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }>;
    competenceScore: number;
    appointedAt: NativeDate;
    appointedBy: string;
    initialRole: string;
    adminNotes: string;
    leaveOfAbsence?: any;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    updatedAt: NativeDate;
    userId: string;
    guildId: string;
    history: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, {}, {}> & {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }>;
    competenceScore: number;
    appointedAt: NativeDate;
    appointedBy: string;
    initialRole: string;
    adminNotes: string;
    leaveOfAbsence?: any;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    updatedAt: NativeDate;
    userId: string;
    guildId: string;
    history: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, {}, {}> & {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }>;
    competenceScore: number;
    appointedAt: NativeDate;
    appointedBy: string;
    initialRole: string;
    adminNotes: string;
    leaveOfAbsence?: any;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    updatedAt: NativeDate;
    userId: string;
    guildId: string;
    history: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, {}, {}> & {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }>;
    competenceScore: number;
    appointedAt: NativeDate;
    appointedBy: string;
    initialRole: string;
    adminNotes: string;
    leaveOfAbsence?: any;
}, mongoose.Document<unknown, {}, {
    updatedAt: NativeDate;
    userId: string;
    guildId: string;
    history: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, {}, {}> & {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }>;
    competenceScore: number;
    appointedAt: NativeDate;
    appointedBy: string;
    initialRole: string;
    adminNotes: string;
    leaveOfAbsence?: any;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    updatedAt: NativeDate;
    userId: string;
    guildId: string;
    history: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, {}, {}> & {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }>;
    competenceScore: number;
    appointedAt: NativeDate;
    appointedBy: string;
    initialRole: string;
    adminNotes: string;
    leaveOfAbsence?: any;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    updatedAt: NativeDate;
    userId: string;
    guildId: string;
    history: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, {}, {}> & {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }>;
    competenceScore: number;
    appointedAt: NativeDate;
    appointedBy: string;
    initialRole: string;
    adminNotes: string;
    leaveOfAbsence?: any;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    updatedAt: NativeDate;
    userId: string;
    guildId: string;
    history: mongoose.Types.DocumentArray<{
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }, {}, {}> & {
        createdAt: NativeDate;
        type: "INCIDENT" | "COMMENDATION" | "PROMOTION" | "DEMOTION" | "HIRED" | "DISMISSED" | "LOA";
        title: string;
        description: string;
        adminId: string;
        adminName: string;
        pointsDelta: number;
        pointsAfter: number;
        evidenceUrls: string[];
    }>;
    competenceScore: number;
    appointedAt: NativeDate;
    appointedBy: string;
    initialRole: string;
    adminNotes: string;
    leaveOfAbsence?: any;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

interface ISubscription extends Document {
    userId: string;
    guildId: string;
    roleId: string;
    tier: string;
    expiresAt: Date;
}
declare const Subscription: mongoose.Model<ISubscription, {}, {}, {}, mongoose.Document<unknown, {}, ISubscription, {}, mongoose.DefaultSchemaOptions> & ISubscription & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ISubscription & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

declare const SystemStatus: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    type: "incident";
    message: string;
    status: "offline" | "degraded";
    service: "site" | "bot" | "database";
    resolved: any;
    resolvedAt?: NativeDate;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    type: "incident";
    message: string;
    status: "offline" | "degraded";
    service: "site" | "bot" | "database";
    resolved: any;
    resolvedAt?: NativeDate;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
    collection: string;
}> & Omit<{
    type: "incident";
    message: string;
    status: "offline" | "degraded";
    service: "site" | "bot" | "database";
    resolved: any;
    resolvedAt?: NativeDate;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    collection: string;
}, {
    type: "incident";
    message: string;
    status: "offline" | "degraded";
    service: "site" | "bot" | "database";
    resolved: any;
    resolvedAt?: NativeDate;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    type: "incident";
    message: string;
    status: "offline" | "degraded";
    service: "site" | "bot" | "database";
    resolved: any;
    resolvedAt?: NativeDate;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps" | "collection"> & {
    timestamps: true;
    collection: string;
}> & Omit<{
    type: "incident";
    message: string;
    status: "offline" | "degraded";
    service: "site" | "bot" | "database";
    resolved: any;
    resolvedAt?: NativeDate;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    type: "incident";
    message: string;
    status: "offline" | "degraded";
    service: "site" | "bot" | "database";
    resolved: any;
    resolvedAt?: NativeDate;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    type: "incident";
    message: string;
    status: "offline" | "degraded";
    service: "site" | "bot" | "database";
    resolved: any;
    resolvedAt?: NativeDate;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

interface IUserActivity extends Document {
    userId: string;
    guildId: string;
    date: Date;
    messages: number;
    voiceMinutes: number;
    starsEarned: number;
}
declare const UserActivity: mongoose.Model<IUserActivity, {}, {}, {}, mongoose.Document<unknown, {}, IUserActivity, {}, mongoose.DefaultSchemaOptions> & IUserActivity & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUserActivity & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

interface IInventoryItem {
    itemId: string;
    amount: number;
    acquiredAt: Date;
}
interface IWalletTransaction {
    type: 'in' | 'out';
    amount: number;
    reason: string;
    date: Date;
}
interface IExchangeHolding {
    ticker: string;
    amount: number;
    avgBuyPrice: number;
}
interface IDroneState {
    unlocked: boolean;
    name: string;
    activeModule: 'cargo' | 'expedition' | 'streak' | 'magnet' | 'trade';
    chargeExpiresAt: Date | null;
    dischargeNotified?: boolean;
}
interface IActiveExpedition {
    zoneId: string | null;
    startedAt: Date | null;
    endsAt: Date | null;
    notified?: boolean;
}
interface ISupplyContract {
    id: string;
    itemId: string;
    requiredAmount: number;
    rewardStars: number;
    rewardXP: number;
    rewardItemId?: string;
    completed: boolean;
}
interface IAwardBadge {
    categoryTitle: string;
    year: number;
    awardName: string;
    icon: string;
}
interface IUserProfile extends Document {
    userId: string;
    guildId: string;
    username: string;
    avatar?: string | null;
    avatarMain?: string | null;
    avatarGuild?: string | null;
    avatarMode?: 'main' | 'guild';
    staffRole?: string | null;
    joinedAt: Date;
    mutesIssued: number;
    isBanned: boolean;
    banReason?: string | null;
    bannedAt?: Date | null;
    dataWipedAt?: Date | null;
    ips: string[];
    deviceTokens: string[];
    fingerprints: string[];
    isVerified: boolean;
    verifyBonusAt?: Date | null;
    verifiedAt?: Date | null;
    verifyOverride?: boolean;
    firstLoginAt?: Date;
    stars: number;
    inventory: IInventoryItem[];
    activeBackground?: string | null;
    activeFrame?: string | null;
    customAccentColor?: string | null;
    skipLootboxAnimation: boolean;
    xpMultiplier: number;
    xpMultiplierExpiresAt?: Date | null;
    starsMultiplier: number;
    starsMultiplierExpiresAt?: Date | null;
    luckMultiplier: number;
    luckMultiplierExpiresAt?: Date | null;
    magnetExpiresAt?: Date | null;
    antiMuteShields: number;
    lastDailyAt?: Date | null;
    dailyStreak: number;
    dailyMilestone?: {
        streak: number;
        stars: number;
    } | null;
    totalMessages: number;
    totalVoiceMinutes: number;
    muteNotificationsDisabled: boolean;
    transferNotifDisabled: boolean;
    dailyNotifEnabled: boolean;
    inflationNotifDisabled: boolean;
    depositNotifDisabled: boolean;
    questNotifDisabled: boolean;
    bpNotifDisabled: boolean;
    notify?: Map<string, boolean>;
    dmQuietHours: boolean;
    dmClosedUntil?: Date | null;
    totalEarned: number;
    totalSpent: number;
    gamesPlayedToday: number;
    lastGameAt: Date | null;
    lastUpgraderDate?: Date | null;
    upgraderPlaysToday: number;
    upgraderTotalPlays: number;
    upgraderTotalProfit: number;
    reputation: number;
    lastReputationGivenAt?: Date | null;
    isWikiEditor: boolean;
    awardBadges: IAwardBadge[];
    commentStrikes: number;
    commentBannedUntil?: Date | null;
    wallClosed: boolean;
    isMuted: boolean;
    mutedUntil?: Date | null;
    muteReason?: string;
    lastWorkAt?: Date | null;
    workShifts: number;
    lastRobAt?: Date | null;
    lastBailAt?: Date | null;
    lastBoostRewardAt?: Date | null;
    seenHints: string[];
    lootboxPityCount: number;
    unlockedAchievements: string[];
    seasonTitles: string[];
    activeTitle?: string | null;
    patreonSince?: Date | null;
    lastPatreonRewardAt?: Date | null;
    lastShieldUsedAt?: Date | null;
    personalShopLimits: Map<string, {
        amountBought: number;
        resetAt: Date;
    }>;
    transactions: IWalletTransaction[];
    drone: IDroneState;
    activeExpedition: IActiveExpedition;
    supplyContracts: ISupplyContract[];
    lastContractsGeneratedAt?: Date | null;
    exchangeBalance: number;
    exchangePortfolio: IExchangeHolding[];
    bio?: string | null;
    profileLayout?: 'classic' | 'bento';
}
declare const UserProfile: mongoose.Model<IUserProfile, {}, {}, {}, mongoose.Document<unknown, {}, IUserProfile, {}, mongoose.DefaultSchemaOptions> & IUserProfile & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUserProfile & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

type QuestActionType = 'messages' | 'voice' | 'daily' | 'shop_buy' | 'craft' | 'lootbox' | 'inventory_use' | 'casino' | 'work' | 'rob' | 'expedition' | 'lottery' | 'deposit' | 'action' | 'casino_win' | 'shop_spend' | 'rep_give' | 'exchange_trade';
type QuestPeriod = 'daily' | 'weekly' | 'monthly' | 'season';
type QuestDifficulty = 'easy' | 'medium' | 'hard';
interface IQuest {
    id: string;
    type: QuestActionType;
    difficulty: QuestDifficulty;
    target: number;
    progress: number;
    rewardStars: number;
    rewardXP: number;
    completed: boolean;
    description: string;
    period: QuestPeriod;
}
interface IUserQuest extends Document {
    userId: string;
    guildId: string;
    quests: IQuest[];
    lastDailyGenerated: Date;
    lastWeeklyGenerated: Date;
    lastMonthlyGenerated: Date;
    lastDailyReroll?: Date;
    dailyRerollsUsed?: number;
    dailyAllBonusClaimed?: boolean;
    dailyAllStreak?: number;
    lastDailyAllDay?: string | null;
}
declare const UserQuest: mongoose.Model<IUserQuest, {}, {}, {}, mongoose.Document<unknown, {}, IUserQuest, {}, mongoose.DefaultSchemaOptions> & IUserQuest & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUserQuest & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;

declare const ViolationEvidence: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    createdAt: NativeDate;
    title: string;
    description: string;
    category: "voice" | "chat" | "cheats" | "scam" | "ban_evasion" | "other";
    guildId: string;
    staffRole: string;
    violatorId: string;
    violatorName: string;
    punishment: "pending" | "ban" | "mute";
    timecodes: string;
    videoUrl: string;
    videoSource: "local" | "external";
    fileSize: number;
    staffId: string;
    staffName: string;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    title: string;
    description: string;
    category: "voice" | "chat" | "cheats" | "scam" | "ban_evasion" | "other";
    guildId: string;
    staffRole: string;
    violatorId: string;
    violatorName: string;
    punishment: "pending" | "ban" | "mute";
    timecodes: string;
    videoUrl: string;
    videoSource: "local" | "external";
    fileSize: number;
    staffId: string;
    staffName: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    title: string;
    description: string;
    category: "voice" | "chat" | "cheats" | "scam" | "ban_evasion" | "other";
    guildId: string;
    staffRole: string;
    violatorId: string;
    violatorName: string;
    punishment: "pending" | "ban" | "mute";
    timecodes: string;
    videoUrl: string;
    videoSource: "local" | "external";
    fileSize: number;
    staffId: string;
    staffName: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    createdAt: NativeDate;
    title: string;
    description: string;
    category: "voice" | "chat" | "cheats" | "scam" | "ban_evasion" | "other";
    guildId: string;
    staffRole: string;
    violatorId: string;
    violatorName: string;
    punishment: "pending" | "ban" | "mute";
    timecodes: string;
    videoUrl: string;
    videoSource: "local" | "external";
    fileSize: number;
    staffId: string;
    staffName: string;
}, mongoose.Document<unknown, {}, {
    createdAt: NativeDate;
    title: string;
    description: string;
    category: "voice" | "chat" | "cheats" | "scam" | "ban_evasion" | "other";
    guildId: string;
    staffRole: string;
    violatorId: string;
    violatorName: string;
    punishment: "pending" | "ban" | "mute";
    timecodes: string;
    videoUrl: string;
    videoSource: "local" | "external";
    fileSize: number;
    staffId: string;
    staffName: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    createdAt: NativeDate;
    title: string;
    description: string;
    category: "voice" | "chat" | "cheats" | "scam" | "ban_evasion" | "other";
    guildId: string;
    staffRole: string;
    violatorId: string;
    violatorName: string;
    punishment: "pending" | "ban" | "mute";
    timecodes: string;
    videoUrl: string;
    videoSource: "local" | "external";
    fileSize: number;
    staffId: string;
    staffName: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    title: string;
    description: string;
    category: "voice" | "chat" | "cheats" | "scam" | "ban_evasion" | "other";
    guildId: string;
    staffRole: string;
    violatorId: string;
    violatorName: string;
    punishment: "pending" | "ban" | "mute";
    timecodes: string;
    videoUrl: string;
    videoSource: "local" | "external";
    fileSize: number;
    staffId: string;
    staffName: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    createdAt: NativeDate;
    title: string;
    description: string;
    category: "voice" | "chat" | "cheats" | "scam" | "ban_evasion" | "other";
    guildId: string;
    staffRole: string;
    violatorId: string;
    violatorName: string;
    punishment: "pending" | "ban" | "mute";
    timecodes: string;
    videoUrl: string;
    videoSource: "local" | "external";
    fileSize: number;
    staffId: string;
    staffName: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

declare const WallMessage: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<{
    text: string;
    authorName: string;
    targetUserId: string;
    authorId: string;
    authorAvatar: string;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    text: string;
    authorName: string;
    targetUserId: string;
    authorId: string;
    authorAvatar: string;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    text: string;
    authorName: string;
    targetUserId: string;
    authorId: string;
    authorAvatar: string;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    text: string;
    authorName: string;
    targetUserId: string;
    authorId: string;
    authorAvatar: string;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    text: string;
    authorName: string;
    targetUserId: string;
    authorId: string;
    authorAvatar: string;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    text: string;
    authorName: string;
    targetUserId: string;
    authorId: string;
    authorAvatar: string;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, mongoose.FlattenMaps<{
    text: string;
    authorName: string;
    targetUserId: string;
    authorId: string;
    authorAvatar: string;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, mongoose.FlattenMaps<{
    text: string;
    authorName: string;
    targetUserId: string;
    authorId: string;
    authorAvatar: string;
} & mongoose.DefaultTimestampProps> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;

export { Article, AuditLog, AwardCategory, AwardIdea, AwardSettings, AwardSuggestion, AwardVote, BP_CATCHUP, Ban, BanAppeal, BattlePass, BssBee, BssValueItem, CustomRole, DEFAULT_FACTIONS, Deposit, FACTION_UNDERDOG_BONUS, FACTION_WEEK, type FactionKey, type FactionPerkType, type FactionType, Giveaway, GuildSettings, type IActiveExpedition, type IActiveServerEvent, type IAdoptedChild, type IAiModerationSettings, type IAwardBadge, type IBan, type IBattlePass, type ICustomRole, type IDeposit, type IDroneState, type IExchangeHolding, type IFactionConfig, type IGiveaway, type IGuildSettings, type IInventoryItem, type IItemDefinition, type IItemLimit, type IItemRecipe, type ILootReward, type IMarriage, type IModActionLog, type IMute, type IQuest, type ISeason, type ISeasonReward, type ISeasonShop, type ISeasonShopOffer, type ISubscription, type ISupplyContract, ITEMS, type IUserActivity, type IUserProfile, type IUserQuest, type IWalletTransaction, type ItemRarity, type ItemType, LOOT_TABLES, Marriage, ModActionLog, Mute, Notification, PERK_LABELS, PERK_TEMPLATES, type QuestActionType, type QuestDifficulty, type QuestPeriod, RecruitmentApplication, RecruitmentForm, Season, StaffBlacklist, StaffDossier, Subscription, SystemStatus, UserActivity, UserProfile, UserQuest, ViolationEvidence, WallMessage, catchUpBonus, catchUpStartsAt, getActiveSeasonCached, getSeasonFactions, getSeasonRewardSources, getTotalSeasonXP, perkLabel, pickUnderdog, weekKeyUtc };
