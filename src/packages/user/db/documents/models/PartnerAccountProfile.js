import mongoose from 'mongoose';

import PartnerAccountProfiles from '../schemas/PartnerAccountProfileSchema';

class PartnerAccountProfile {
    getPartnerAccountProfileById(_id) {
        return PartnerAccountProfiles.findById(_id);
    }

    getPartnerAccountProfile(partnerAccountId, _id, document) {
        console.log(_id, '---getPartnerAccountProfile  _id', document);
        return PartnerAccountProfiles.find(
            { partnerAccountId },
            { [document]: { $elemMatch: { _id: mongoose.Types.ObjectId(_id) } } }
        );
    }

    getPartnerAccountProfiles(query, modelName, partnerAccountId) {
        if (modelName === '') return PartnerAccountProfiles.find({ partnerAccountId }, { partnerAccountId: 1 });
        console.log(partnerAccountId, '---partnerAccountId');
        return PartnerAccountProfiles.find({ partnerAccountId }, { [modelName]: { $elemMatch: query } });
        // return PartnerAccountProfiles.aggregate([
        //     // { $match: { partnerAccountProfile: {$elemMatch: query} } },
        //     {
        //         $project: {
        //             $filter: {
        //                 input: "$partnerAccountProfile",
        //                 as: "partnerAccountProfile",
        //                 cond: query
        //             },
        //             partnerAccountProfile: {firstName: 1, lastName: 1}
        //         }
        //     }
        // ]);
    }

    async createPartnerAccountProfile(data) {
        const partnerAccountId = data.partnerAccountId;
        const partnerAccountProfile = await PartnerAccountProfiles.findOne({ partnerAccountId });
        if (!partnerAccountProfile) {
            const agencySchema = new PartnerAccountProfiles({
                partnerAccountId,
                partnerAccountBasicProfiles: [],
                partnerAccountAgencyDetailedProfiles: []
            });
            await agencySchema.save();
        }
        data._id = new mongoose.Types.ObjectId();
        return PartnerAccountProfiles.updateOne({ partnerAccountId }, { $push: { [data.document]: data } });
    }

    updatePartnerAccountProfile(_id, data) {
        data._id = new mongoose.Types.ObjectId(_id);
        return PartnerAccountProfiles.update(
            {},
            { $set: { [data.document + '.$[elem]']: data } },
            { arrayFilters: [{ 'elem._id': mongoose.Types.ObjectId(_id) }] }
        );
    }

    deletePartnerAccountProfile(_id, document) {
        console.log(_id, '_id -PartnerAccountProfile-  document-', document);

        return PartnerAccountProfiles.update({}, { $pull: { [document]: { _id: mongoose.Types.ObjectId(_id) } } });
    }
}

export const partnerAccountProfile = new PartnerAccountProfile();
